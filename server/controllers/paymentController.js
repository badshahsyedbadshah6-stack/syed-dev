const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const User = require('../models/User');

// Create payment intent
const createPaymentIntent = async (req, res) => {
  try {
    const { amount, currency = 'usd', paymentMethodId } = req.body;
    const userId = req.user.id;

    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to cents
      currency,
      payment_method: paymentMethodId,
      confirmation_method: 'manual',
      confirm: true,
      return_url: `${process.env.CLIENT_URL}/payment/success`,
      metadata: {
        userId
      }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });

  } catch (error) {
    console.error('Payment intent error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment intent'
    });
  }
};

// Create subscription
const createSubscription = async (req, res) => {
  try {
    const { priceId, paymentMethodId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Create or retrieve customer
    let customer;
    if (user.stripeCustomerId) {
      customer = await stripe.customers.retrieve(user.stripeCustomerId);
    } else {
      customer = await stripe.customers.create({
        email: user.email,
        payment_method: paymentMethodId,
        metadata: {
          userId: user._id.toString()
        }
      });
      
      // Save customer ID to user
      user.stripeCustomerId = customer.id;
      await user.save();
    }

    // Attach payment method to customer
    await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customer.id
    });

    // Set as default payment method
    await stripe.customers.update(customer.id, {
      invoice_settings: {
        default_payment_method: paymentMethodId
      }
    });

    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: priceId }],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent'],
      metadata: {
        userId: user._id.toString()
      }
    });

    // Update user subscription
    const planType = priceId.includes('pro') ? 'pro' : 'enterprise';
    user.subscription = planType;
    user.subscriptionEnds = new Date(subscription.current_period_end * 1000);
    user.credits += planType === 'pro' ? 100 : 500;
    await user.save();

    res.json({
      success: true,
      subscriptionId: subscription.id,
      clientSecret: subscription.latest_invoice.payment_intent.client_secret,
      subscription
    });

  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create subscription'
    });
  }
};

// Cancel subscription
const cancelSubscription = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user || !user.stripeCustomerId) {
      return res.status(404).json({
        success: false,
        message: 'No active subscription found'
      });
    }

    // Cancel subscription at period end
    const subscriptions = await stripe.subscriptions.list({
      customer: user.stripeCustomerId,
      status: 'active'
    });

    if (subscriptions.data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No active subscription found'
      });
    }

    const subscription = subscriptions.data[0];
    const canceledSubscription = await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: true
    });

    // Update user subscription
    user.subscription = 'free';
    await user.save();

    res.json({
      success: true,
      message: 'Subscription canceled at period end',
      canceledAt: new Date(canceledSubscription.canceled_at * 1000),
      endsAt: new Date(canceledSubscription.current_period_end * 1000)
    });

  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel subscription'
    });
  }
};

// Get subscription status
const getSubscriptionStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user || !user.stripeCustomerId) {
      return res.json({
        success: true,
        subscription: null,
        status: 'none'
      });
    }

    const subscriptions = await stripe.subscriptions.list({
      customer: user.stripeCustomerId,
      status: 'active'
    });

    if (subscriptions.data.length === 0) {
      return res.json({
        success: true,
        subscription: null,
        status: 'none',
        userSubscription: user.subscription
      });
    }

    const subscription = subscriptions.data[0];
    const product = await stripe.products.retrieve(subscription.items.data[0].price.product);

    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        currentPeriodEnd: subscription.current_period_end,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        product: {
          name: product.name,
          description: product.description
        },
        price: {
          amount: subscription.items.data[0].price.unit_amount,
          currency: subscription.items.data[0].price.currency,
          interval: subscription.items.data[0].price.recurring.interval
        }
      },
      userSubscription: user.subscription,
      credits: user.credits
    });

  } catch (error) {
    console.error('Get subscription status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get subscription status'
    });
  }
};

// Purchase credits
const purchaseCredits = async (req, res) => {
  try {
    const { amount, paymentMethodId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Create or retrieve customer
    let customer;
    if (user.stripeCustomerId) {
      customer = await stripe.customers.retrieve(user.stripeCustomerId);
    } else {
      customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          userId: user._id.toString()
        }
      });
      
      user.stripeCustomerId = customer.id;
      await user.save();
    }

    // Create payment intent for credits
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: 'usd',
      customer: customer.id,
      payment_method: paymentMethodId,
      confirm: true,
      metadata: {
        userId: user._id.toString(),
        type: 'credits',
        creditAmount: amount <= 10 ? '50' : amount <= 25 ? '150' : '500'
      }
    });

    if (paymentIntent.status === 'succeeded') {
      // Add credits to user account
      const creditsToAdd = amount <= 10 ? 50 : amount <= 25 ? 150 : 500;
      user.credits += creditsToAdd;
      await user.save();

      res.json({
        success: true,
        message: `Successfully purchased ${creditsToAdd} credits`,
        creditsAdded: creditsToAdd,
        totalCredits: user.credits
      });
    } else {
      res.json({
        success: true,
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      });
    }

  } catch (error) {
    console.error('Purchase credits error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to purchase credits'
    });
  }
};

// Webhook handler
const handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.log('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      if (invoice.subscription) {
        // Update user credits for subscription renewal
        const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
        const userId = subscription.metadata.userId;
        
        if (userId) {
          const user = await User.findById(userId);
          if (user) {
            user.credits += 100; // Add monthly credits
            user.subscriptionEnds = new Date(subscription.current_period_end * 1000);
            await user.save();
          }
        }
      }
      break;

    case 'customer.subscription.deleted':
      const deletedSubscription = event.data.object;
      const deletedUserId = deletedSubscription.metadata.userId;
      
      if (deletedUserId) {
        const user = await User.findById(deletedUserId);
        if (user) {
          user.subscription = 'free';
          await user.save();
        }
      }
      break;

    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object;
      if (paymentIntent.metadata.type === 'credits') {
        const userId = paymentIntent.metadata.userId;
        const creditsToAdd = parseInt(paymentIntent.metadata.creditAmount);
        
        if (userId) {
          const user = await User.findById(userId);
          if (user) {
            user.credits += creditsToAdd;
            await user.save();
          }
        }
      }
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.json({ received: true });
};

module.exports = {
  createPaymentIntent,
  createSubscription,
  cancelSubscription,
  getSubscriptionStatus,
  purchaseCredits,
  handleWebhook
};
