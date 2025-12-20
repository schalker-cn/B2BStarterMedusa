import OrderOverview from "@/modules/account/components/order-overview"
import { StoreOrder } from "@medusajs/types"
import { Heading } from "@medusajs/ui"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Orders",
  description: "Overview of your previous orders.",
}

export default async function Orders() {
  const orders: StoreOrder[] = []

  return (
    <div
      className="w-full flex flex-col gap-y-4"
      data-testid="orders-page-wrapper"
    >
      <div className="mb-4">
        <Heading>Orders</Heading>
      </div>
      <div>
        <Heading level="h2" className="text-neutral-700 mb-4">
          Completed Orders
        </Heading>

        <OrderOverview orders={orders} />
      </div>
    </div>
  )
}
