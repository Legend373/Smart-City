"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TransportRoute } from "@/types/transport.types";

interface AddRouteDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  newRoute: Partial<TransportRoute>;
  setNewRoute: (route: Partial<TransportRoute>) => void;
  handleAddRoute: () => void;
}

export default function AddRouteDialog({
  isOpen,
  onOpenChange,
  newRoute,
  setNewRoute,
  handleAddRoute,
}: AddRouteDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Transport Route</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <Input
            placeholder="Route ID"
            value={newRoute.routeId || ""}
            onChange={(e) =>
              setNewRoute({ ...newRoute, routeId: e.target.value })
            }
          />
          <Input
            placeholder="Route Name"
            value={newRoute.routeName || ""}
            onChange={(e) =>
              setNewRoute({ ...newRoute, routeName: e.target.value })
            }
          />
          <Select
            value={newRoute.type || ""}
            onValueChange={(value) => setNewRoute({ ...newRoute, type: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Transport Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bus">Bus</SelectItem>
              <SelectItem value="subway">Subway</SelectItem>
              <SelectItem value="train">Train</SelectItem>
              <SelectItem value="ferry">Ferry</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button onClick={handleAddRoute}>Add Route</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
