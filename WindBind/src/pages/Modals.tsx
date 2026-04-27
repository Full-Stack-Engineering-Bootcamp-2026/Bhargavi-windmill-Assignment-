import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

export default function Modals() {
  return (
    <div className="container px-6 mx-auto grid">
      <h2 className="my-6 text-2xl font-semibold text-gray-700 dark:text-gray-200">
        Modals
      </h2>

      <div className="p-4 bg-white rounded-lg shadow-xs dark:bg-[#1a1c23] flex gap-4">

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white">
              Open Modal
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Modal Title</DialogTitle>
            </DialogHeader>

            <div className="text-sm text-gray-600 dark:text-gray-400">
              This is a simple modal using Dialog component.
            </div>

            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button variant="outline">Close</Button>
              </DialogClose>

              <DialogClose asChild>
                <Button className="bg-[#8b5cf6] text-white">
                  Accept
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Delete Item
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Delete Item</DialogTitle>
            </DialogHeader>

            <div className="text-sm text-gray-500 dark:text-gray-400">
              Are you sure you want to delete this item?
            </div>

            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>

              <DialogClose asChild>
                <Button className="bg-red-600 hover:bg-red-700 text-white">
                  Delete
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}