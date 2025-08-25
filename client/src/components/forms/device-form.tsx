import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { insertDeviceSchema, type Device } from "@shared/schema";
import { X } from "lucide-react";

const deviceFormSchema = insertDeviceSchema.extend({
  powerConsumption: z.string().min(1, "Power consumption is required"),
  usageHours: z.string().min(1, "Usage hours is required"),
}).omit({
  organizationId: true,
});

type DeviceFormData = z.infer<typeof deviceFormSchema>;

interface DeviceFormProps {
  device?: Device | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeviceForm({ device, onClose, onSuccess }: DeviceFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<DeviceFormData>({
    resolver: zodResolver(deviceFormSchema),
    defaultValues: {
      name: device?.name || "",
      type: device?.type || "laptop",
      serialNumber: device?.serialNumber || "",
      userId: device?.userId || "",
      powerConsumption: device?.powerConsumption?.toString() || "",
      usageHours: device?.usageHours?.toString() || "",
      isActive: device?.isActive ?? true,
    },
  });

  const createDeviceMutation = useMutation({
    mutationFn: async (data: DeviceFormData) => {
      const payload = {
        ...data,
        powerConsumption: parseFloat(data.powerConsumption),
        usageHours: parseFloat(data.usageHours),
        userId: data.userId || null,
      };
      
      if (device) {
        await apiRequest("PUT", `/api/devices/${device.id}`, payload);
      } else {
        await apiRequest("POST", "/api/devices", payload);
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: device ? "Device updated successfully" : "Device created successfully",
      });
      reset();
      onSuccess();
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: device ? "Failed to update device" : "Failed to create device",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: DeviceFormData) => {
    createDeviceMutation.mutate(data);
  };

  const deviceTypeValue = watch("type");

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>
              {device ? "Edit Device" : "Add New Device"}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-testid="button-close-device-form"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Device Name</Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="e.g., MacBook Pro 16"
              data-testid="input-device-name"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="type">Device Type</Label>
            <Select
              value={deviceTypeValue}
              onValueChange={(value) => setValue("type", value as any)}
            >
              <SelectTrigger data-testid="select-device-type">
                <SelectValue placeholder="Select device type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="laptop">Laptop</SelectItem>
                <SelectItem value="desktop">Desktop</SelectItem>
                <SelectItem value="mobile">Mobile</SelectItem>
                <SelectItem value="tablet">Tablet</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && (
              <p className="text-sm text-red-600 mt-1">{errors.type.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="serialNumber">Serial Number (Optional)</Label>
            <Input
              id="serialNumber"
              {...register("serialNumber")}
              placeholder="e.g., MBP-2023-001"
              data-testid="input-serial-number"
            />
          </div>

          <div>
            <Label htmlFor="userId">User/Owner (Optional)</Label>
            <Input
              id="userId"
              {...register("userId")}
              placeholder="e.g., john.smith@company.com"
              data-testid="input-user-id"
            />
          </div>

          <div>
            <Label htmlFor="powerConsumption">Power Consumption (Watts)</Label>
            <Input
              id="powerConsumption"
              type="number"
              step="0.1"
              {...register("powerConsumption")}
              placeholder="e.g., 65"
              data-testid="input-power-consumption"
            />
            {errors.powerConsumption && (
              <p className="text-sm text-red-600 mt-1">{errors.powerConsumption.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="usageHours">Usage Hours per Day</Label>
            <Input
              id="usageHours"
              type="number"
              step="0.1"
              {...register("usageHours")}
              placeholder="e.g., 8.5"
              data-testid="input-usage-hours"
            />
            {errors.usageHours && (
              <p className="text-sm text-red-600 mt-1">{errors.usageHours.message}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-testid="button-cancel-device-form"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createDeviceMutation.isPending}
              className="bg-hexaware-blue hover:bg-blue-700"
              data-testid="button-submit-device-form"
            >
              {createDeviceMutation.isPending 
                ? "Saving..." 
                : device ? "Update Device" : "Add Device"
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
