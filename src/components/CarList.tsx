import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCars, deleteCar } from "../api/carApi";
import type { Car } from "../types/Car";
import EditCar from "./EditCar";
import { Button, Table, TableCell, TableHead, TableRow } from "@mui/material";
import AddCar from "./AddCar";

type CarWithLinks = Car & {
  _links: {
    self: {
      href: string;
    };
  };
};

export default function CarList() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<CarWithLinks[]>({
    queryKey: ["cars"],
    queryFn: async () => (await getCars()) as CarWithLinks[],
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
    },
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <AddCar />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Brand</TableCell>
            <TableCell>Model</TableCell>
            <TableCell>Color</TableCell>
            <TableCell>Fuel</TableCell>
            <TableCell>Year</TableCell>
            <TableCell>Price</TableCell>
          </TableRow>
        </TableHead>
        <tbody>
          {data?.map((car: CarWithLinks) => (
            <TableRow key={car._links.self.href}>
              <TableCell>{car.brand}</TableCell>
              <TableCell>{car.model}</TableCell>
              <TableCell>{car.color}</TableCell>
              <TableCell>{car.fuel}</TableCell>
              <TableCell>{car.modelYear}</TableCell>
              <TableCell>{car.price}</TableCell>
              <TableCell>
                <EditCar car={car} />
              </TableCell>
              <TableCell>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => deleteMutation.mutate(car._links.self.href)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </>
  );
}
