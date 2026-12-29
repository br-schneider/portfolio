type Subscription = {
  id: string
  customer: string
  items: {
    data: {
      quantity?: number
      price: {
        currency: string
        unit_amount: number | null
        recurring: { interval: string; interval_count: number } | null
      }
    }[]
  }
}

const periodsPerYear: Record<string, number> = {
  day: 365,
  week: 52,
  month: 12,
  year: 1,
}

function yearlyCents({ items }: Subscription) {
  return items.data.reduce((total, { price, quantity = 1 }) => {
    const periods = periodsPerYear[price.recurring?.interval ?? '']
    if (
      price.currency !== 'usd' ||
      price.unit_amount === null ||
      !price.recurring ||
      !periods
    ) {
      throw new Error('Unexpected SelfPing price')
    }

    return (
      total +
      (price.unit_amount * quantity * periods) / price.recurring.interval_count
    )
  }, 0)
}

export async function getSelfPingArr() {
  const key = process.env.SELFPING_STRIPE_KEY
  const ownCustomer = process.env.SELFPING_OWN_CUSTOMER_ID
  if (!key || !ownCustomer) return null

  try {
    let cents = 0
    let startingAfter: string | undefined

    do {
      const query = new URLSearchParams({ status: 'active', limit: '100' })
      if (startingAfter) query.set('starting_after', startingAfter)

      const response = await fetch(
        `https://api.stripe.com/v1/subscriptions?${query}`,
        {
          headers: {
            Authorization: `Bearer ${key}`,
            'Stripe-Version': '2026-12-16.endive',
          },
          next: { revalidate: 86400 },
          signal: AbortSignal.timeout(5000),
        },
      )
      if (!response.ok) throw new Error('Could not fetch subscriptions')

      const page: { data: Subscription[]; has_more: boolean } =
        await response.json()
      for (const subscription of page.data) {
        if (subscription.customer !== ownCustomer) {
          cents += yearlyCents(subscription)
        }
      }
      startingAfter = page.has_more ? page.data.at(-1)?.id : undefined
    } while (startingAfter)

    return cents / 100
  } catch {
    return null
  }
}
