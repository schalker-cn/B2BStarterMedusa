"use server"

import { sdk } from "@/lib/config"
import { HttpTypes } from "@medusajs/types"
import { sdkMock } from "../mockConfig"

export const listCategories = async (
  query?: Record<string, any>
): Promise<HttpTypes.StoreProductCategory[]> => {
  const limit = query?.limit || 100

  return sdkMock.client.listCategories({
    limit,
    ...query,
  })
}

export const getCategoryByHandle = async (
  categoryHandle: string[]
): Promise<HttpTypes.StoreProductCategory> => {

  return sdkMock.client.getCategoryByHandle(categoryHandle)
}
