// 'use client'

// import { register } from '@/app/actions/auth'
// import { zodResolver } from '@hookform/resolvers/zod'
// import {
//   Button,
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormMessage,
//   Input,
// } from '@/components/ui'
// import {
//   getRegistrationSchema,
//   RegistrationSchema,
// } from '@/lib/schemas/auth-schemas'
// import { EyeIcon, EyeOffIcon } from 'lucide-react'
// import { useForm } from 'react-hook-form'
// import { useTranslation } from 'react-i18next'
// import { useActionState, useState } from 'react'

// const initialState = {
//   email: '',
//   firstName: '',
//   lastName: '',
//   username: '',
//   password: '',
// }

// const SignUp = () => {
//   const { t } = useTranslation('header')

//   const [showPassword, setShowPassword] = useState(false)

//   const [state, formAction, isPending] = useActionState(() => {}, initialState)

//   const form = useForm<RegistrationSchema>({
//     resolver: zodResolver(getRegistrationSchema(t)),
//   })

//   return (
//     <div>
//       <Form {...form}>
//         <form action={formAction} className="space-y-6">
//           <FormField
//             control={form.control}
//             name="firstName"
//             render={({ field }) => (
//               <FormItem>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     placeholder={t('placeholder_first_name')}
//                     className="h-12 bg-gray-100"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <FormField
//             control={form.control}
//             name="lastName"
//             render={({ field }) => (
//               <FormItem>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     placeholder={t('placeholder_last_name')}
//                     className="h-12 bg-gray-100"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <FormField
//             control={form.control}
//             name="username"
//             render={({ field }) => (
//               <FormItem>
//                 <FormControl>
//                   <Input
//                     {...field}
//                     placeholder={t('placeholder_username')}
//                     className="h-12 bg-gray-100"
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <FormField
//             control={form.control}
//             name="password"
//             render={({ field }) => (
//               <FormItem>
//                 <FormControl>
//                   <div className="relative">
//                     <Input
//                       {...field}
//                       type={showPassword ? 'text' : 'password'}
//                       placeholder={t('placeholder_password')}
//                       className="h-12 bg-gray-100 pr-10"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2"
//                     >
//                       {showPassword ? (
//                         <EyeOffIcon className="h-5 w-5 text-gray-500" />
//                       ) : (
//                         <EyeIcon className="h-5 w-5 text-gray-500" />
//                       )}
//                     </button>
//                   </div>
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <Button
//             type="submit"
//             className="h-12 w-full bg-primary text-base font-semibold hover:bg-primary-foreground hover:text-foreground"
//             disabled={isPending}
//           >
//             {t('agree_and_continue')}
//           </Button>
//         </form>
//       </Form>
//     </div>
//   )
// }

// export default SignUp
