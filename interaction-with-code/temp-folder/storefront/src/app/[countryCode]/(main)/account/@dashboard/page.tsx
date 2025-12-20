import { Metadata } from "next"
import { StoreOrder } from "@medusajs/types"
import { retrieveCustomer } from "@/lib/data/customer"
import Overview from "@/modules/account/components/overview"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Account",
  description: "Overview of your account activity.",
}

export default async function OverviewTemplate() {
  const customer = await retrieveCustomer().catch(() => null)
  const orders: StoreOrder[] = []

  if (!customer) {
    notFound()
  }

  return <Overview customer={customer} orders={orders} />
}
