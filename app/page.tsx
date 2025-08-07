"use client"

import { useState } from "react"
import { CRMLayout } from "@/components/crm-layout"
import { DashboardContent } from "@/components/pages/dashboard"

export default function HomePage() {
  return (
  <div>
    <CRMLayout>
      <DashboardContent  />
    </CRMLayout>
    </div>
  )
}
