import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { useState } from "react";
import { addCar } from "../api/carApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Car } from "../types/Car";

const initialCar: Car = {
  brand: "",
  model: "",
  color: "",
  fuel: "",
  modelYear: 0,
  price: 0,
};

export default function AddCar() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<Car>(initialCar);

  const mutation = useMutation({
    mutationFn: addCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      setCar(initialCar);
      setOpen(false);
    },
  });

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCar(initialCar);
  };

  const handleSave = () => {
    if (
      !car.brand.trim() ||
      !car.model.trim() ||
      car.modelYear <= 0 ||
      car.price <= 0
    ) {
      return;
    }

    mutation.mutate(car);
  };

  return (
    <>
      <Button variant="outlined" color="primary" onClick={handleOpen}>
        Add Car
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle color="primary">New Car</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Brand"
            value={car.brand}
            onChange={(e) => setCar({ ...car, brand: e.target.value })}
            required
            fullWidth
          />
          <TextField
            margin="dense"
            label="Model"
            value={car.model}
            onChange={(e) => setCar({ ...car, model: e.target.value })}
            required
            fullWidth
          />
          <TextField
            margin="dense"
            label="Color"
            value={car.color}
            onChange={(e) => setCar({ ...car, color: e.target.value })}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Fuel"
            value={car.fuel}
            onChange={(e) => setCar({ ...car, fuel: e.target.value })}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Year"
            type="number"
            value={car.modelYear}
            onChange={(e) =>
              setCar({
                ...car,
                modelYear: parseInt(e.target.value) || 0,
              })
            }
            slotProps={{ htmlInput: { min: 1 } }}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Price"
            type="number"
            value={car.price}
            onChange={(e) =>
              setCar({
                ...car,
                price: parseFloat(e.target.value) || 0,
              })
            }
            slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
            fullWidth
          />
          {mutation.isError && (
            <p style={{ color: "#d32f2f", marginTop: 8 }}>
              Failed to save car. Please try again.
            </p>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={mutation.isPending}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            color="primary"
            disabled={
              mutation.isPending ||
              !car.brand.trim() ||
              !car.model.trim() ||
              car.modelYear <= 0 ||
              car.price <= 0
            }
          >
            {mutation.isPending ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
