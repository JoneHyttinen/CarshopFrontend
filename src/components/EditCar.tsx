import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import { updateCar } from "../api/carApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Car } from "../types/Car";

type Props = {
  car: Car & {
    _links: {
      self: { href: string };
    };
  };
};

export default function EditCar({ car }: Props) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editedCar, setEditedCar] = useState<Car>({
    brand: car.brand,
    model: car.model,
    color: car.color,
    fuel: car.fuel,
    modelYear: car.modelYear,
    price: car.price,
  });

  const mutation = useMutation({
    mutationFn: updateCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      handleClose();
    },
  });

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    mutation.mutate({ link: car._links.self.href, updatedCar: editedCar });
  };

  return (
    <>
      <Button onClick={handleOpen}>Edit</Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle color="primary">Edit Car</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Brand"
            value={editedCar.brand}
            onChange={(e) =>
              setEditedCar({ ...editedCar, brand: e.target.value })
            }
            fullWidth
          />
          <TextField
            margin="dense"
            label="Model"
            value={editedCar.model}
            onChange={(e) =>
              setEditedCar({ ...editedCar, model: e.target.value })
            }
            fullWidth
          />
          <TextField
            margin="dense"
            label="Color"
            value={editedCar.color}
            onChange={(e) =>
              setEditedCar({ ...editedCar, color: e.target.value })
            }
            fullWidth
          />
          <TextField
            margin="dense"
            label="Fuel"
            value={editedCar.fuel}
            onChange={(e) =>
              setEditedCar({ ...editedCar, fuel: e.target.value })
            }
            fullWidth
          />
          <TextField
            margin="dense"
            label="Year"
            value={editedCar.modelYear}
            onChange={(e) =>
              setEditedCar({
                ...editedCar,
                modelYear: parseInt(e.target.value) || 0,
              })
            }
            fullWidth
          />
          <TextField
            margin="dense"
            label="Price"
            value={editedCar.price}
            onChange={(e) =>
              setEditedCar({
                ...editedCar,
                price: parseFloat(e.target.value) || 0,
              })
            }
            fullWidth
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
