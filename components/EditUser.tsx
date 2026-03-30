"use client"

import { SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";

const EditUser = () => {
    return (
        <SheetContent>
            <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
            </SheetHeader>
        </SheetContent>
    )
}

export default EditUser;