import { useMutation } from "@tanstack/react-query";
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
import { insertTransportationSchema } from "@shared/schema";
import { X } from "lucide-react";

const transportationFormSchema = insertTransportationSchema.extend({
  distanceMiles: z.string().min(1, "Distance is required"),
  date: z.string().min(1, "Date is required"),
}).omit({
  organizationId: true,
  userId: true,
});

type TransportationFormData = z.infer<typeof transportationFormSchema>;

interface TransportationFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function TransportationForm({ onClose, onSuccess }: TransportationFormProps) {
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<TransportationFormData>({
    resolver: zodResolver(transportationFormSchema),
    defaultValues: {
      transportationType: "personal_vehicle",
      vehicleType: "gasoline_car",
      distanceMiles: "",
      purpose: "",
      date: "",
    },
  });

  const createTransportationMutation = useMutation({
    mutationFn: async (data: TransportationFormData) => {
      const payload = {
        ...data,
        distanceMiles: parseFloat(data.distanceMiles),
        date: new Date(data.date),
      };
      
      await apiRequest("POST", "/api/transportation", payload);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Transportation data added successfully",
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
        description: "Failed to add transportation data",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: TransportationFormData) => {
    createTransportationMutation.mutate(data);
  };

  const transportationType = watch("transportationType");
  const vehicleType = watch("vehicleType");

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Add Transportation Data</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-testid="button-close-transportation-form"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="transportationType">Transportation Type</Label>
            <Select
              value={transportationType}
              onValueChange={(value) => setValue("transportationType", value as any)}
            >
              <SelectTrigger data-testid="select-transportation-type">
                <SelectValue placeholder="Select transportation type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="personal_vehicle">Personal Vehicle</SelectItem>
                <SelectItem value="public_transport">Public Transport</SelectItem>
                <SelectItem value="business_flight">Business Flight</SelectItem>
                <SelectItem value="taxi_rideshare">Taxi/Ride Share</SelectItem>
              </SelectContent>
            </Select>
            {errors.transportationType && (
              <p className="text-sm text-red-600 mt-1">{errors.transportationType.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="vehicleType">Vehicle Type</Label>
            <Select
              value={vehicleType}
              onValueChange={(value) => setValue("vehicleType", value as any)}
            >
              <SelectTrigger data-testid="select-vehicle-type">
                <SelectValue placeholder="Select vehicle type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gasoline_car">Gasoline Car</SelectItem>
                <SelectItem value="hybrid_car">Hybrid Car</SelectItem>
                <SelectItem value="electric_car">Electric Car</SelectItem>
                <SelectItem value="diesel_car">Diesel Car</SelectItem>
                <SelectItem value="bus">Bus</SelectItem>
                <SelectItem value="train">Train</SelectItem>
                <SelectItem value="commercial_flight">Commercial Flight</SelectItem>
              </SelectContent>
            </Select>
            {errors.vehicleType && (
              <p className="text-sm text-red-600 mt-1">{errors.vehicleType.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="distanceMiles">Distance (miles)</Label>
            <Input
              id="distanceMiles"
              type="number"
              step="0.1"
              {...register("distanceMiles")}
              placeholder="Enter distance"
              data-testid="input-distance-miles"
            />
            {errors.distanceMiles && (
              <p className="text-sm text-red-600 mt-1">{errors.distanceMiles.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              {...register("date")}
              data-testid="input-date"
            />
            {errors.date && (
              <p className="text-sm text-red-600 mt-1">{errors.date.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="purpose">Purpose (Optional)</Label>
            <Select
              value={watch("purpose") || ""}
              onValueChange={(value) => setValue("purpose", value || undefined)}
            >
              <SelectTrigger data-testid="select-purpose">
                <SelectValue placeholder="Select purpose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily_commute">Daily Commute</SelectItem>
                <SelectItem value="business_meeting">Business Meeting</SelectItem>
                <SelectItem value="client_visit">Client Visit</SelectItem>
                <SelectItem value="conference_training">Conference/Training</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-testid="button-cancel-transportation-form"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createTransportationMutation.isPending}
              className="bg-hexaware-blue hover:bg-blue-700"
              data-testid="button-submit-transportation-form"
            >
              {createTransportationMutation.isPending 
                ? "Saving..." 
                : "Add Transportation Data"
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
