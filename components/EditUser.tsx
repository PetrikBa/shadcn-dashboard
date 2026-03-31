"use client"

import { 
    SheetContent, 
    SheetDescription, 
    SheetHeader, 
    SheetTitle 
} from "./ui/sheet";

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod/v4"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "./ui/button";

const formSchema = z.object({
  username: z.string().min(2, "Username must be at least 2 characters long"),
  email: z.email("Invalid email address").min(5, "Email must be at least 5 characters long"),
  phone: z.string().min(10, "Phone number must be at least 10 characters long"),
  location: z.string().min(2, "Location must be at least 2 characters long"), 
  role: z.enum(["admin", "user"]),
})

const EditUser = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "john.doe",
      email: "john.doe@example.com",
      phone: "1234567890",
      location: "New York",
      role: "admin",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success(`User ${values.username} updated`)
  }

  return (
    <SheetContent>
      <SheetHeader>
        <SheetTitle className="mb-4">Edit user</SheetTitle>
        <SheetDescription asChild>
          <div className="flex flex-col gap-0.5 p-4">
        <Form {...form}>
          <form className="space-y-8">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="john.doe" {...field} />
                  </FormControl>
                  <FormDescription>
                    This name will be visible in the dashboard.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email" {...field} />
                  </FormControl>
                  <FormDescription>Enter a valid email address</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
                render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl> 
                    <Input placeholder="phone" {...field} />
                  </FormControl>
                  <FormDescription>Enter phone number in correct format</FormDescription>    
                    <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
                render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl> 
                    <Input placeholder="location" {...field} />
                  </FormControl>
                  <FormDescription>Enter location</FormDescription>    
                    <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}    
                name="role"
                render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                    <FormControl>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="user">User</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                            </Select>
                    </FormControl>
                    <FormDescription>Only verified users can be admins</FormDescription>
                    <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Save changes</Button>
          </form>
        </Form>
      </div>
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  )
}

export default EditUser;