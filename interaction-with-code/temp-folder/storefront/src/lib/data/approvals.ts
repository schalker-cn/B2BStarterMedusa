"use server"

import { sdk } from "@/lib/config"
import {
  getAuthHeaders,
  getCacheOptions,
  getCacheTag,
} from "@/lib/data/cookies"
import { getCartApprovalStatus } from "@/lib/util/get-cart-approval-status"
import { FilterType } from "@/types"
import {
  ApprovalStatusType,
  StoreApprovalResponse,
  StoreApprovalsResponse,
} from "@/types/approval"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import { retrieveCart } from "./cart"

type ListApprovalsParams = {
  status?: FilterType
  type?: FilterType
  offset?: number
  limit?: number
  order?: string
}

export const retrieveApproval = async (approvalId: string) => {}

export const updateApproval = async (
  approvalId: string,
  status: ApprovalStatusType
) => {
  console.log("order status changed:", approvalId, status)
}

export const startApprovalFlow = async (approvalId: string, cartId: string) => {
  await updateApproval(approvalId, ApprovalStatusType.APPROVED)

  const cart = await retrieveCart(cartId)

  const { isPendingAdminApproval } = getCartApprovalStatus(cart)

  if (!isPendingAdminApproval) {
    redirect(`/checkout?cartId=${cartId}&step=payment`)
  }
}
