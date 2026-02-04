import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster, toast } from 'sonner'

import './index.css'
import { InstagramApp } from './07-useOptimistic/InstagramApp.tsx'
import { ClientInformation } from './08-use-suspense/ClientInformation.tsx'
import { getUserAction } from './08-use-suspense/api/get-user.action.ts'
import { ProfessionalApp } from './09-useContext/ProfessionalApp.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster richColors/>
    <ProfessionalApp/>
  </StrictMode>,
)
