import express from "express";
import { unitsTable, Unit } from "./memory";
// https://www.npmjs.com/package/express

const exp = express();
exp.use(express.json());


// create
exp.post("/unitsTable", (req: express.Request, res: express.Response) => {
  const newUnit: Unit = req.body;
  unitsTable.push(newUnit);
  res.status(201).json(newUnit);
});

// read

exp.get("/unitsTable", (req: express.Request, res: express.Response) => {
  res.json(unitsTable); // all items
});

exp.get("/unitsTable/:id", (req: express.Request, res: express.Response) => {
  const id = Number(req.params.id);
  const unit = unitsTable.find((u) => u.id === id); // find one by id

  if (unit) { res.json(unit); }
  else { res.status(404).send("You probably missed something, try again with another item"); }
});

// update

exp.put("/unitsTable/:id", (req: express.Request, res: express.Response) => {
  const id = Number(req.params.id);
  const unit = unitsTable.find(i => i.id === id);

  if (unit) {
    unit.name = req.body.name; // update properties
    res.json(unit); // return updated item
  } else res.status(404).json({ message: "You probably missed something, try again with another item" });
});

// delete
exp.delete("/unitsTable/:id", (req: express.Request, res: express.Response) => {
  const id = Number(req.params.id);
  const index = unitsTable.findIndex(i => i.id === id);
  if (index !== -1) { // checking for that index
    const deletedUnit = unitsTable.splice(index, 1)[0]; // remove item from array just as Deleted
    res.json(deletedUnit);
  } else {
    res.status(404).json({ message: "You probably missed something, try again with another item" });
  }
});


exp.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});


// curl -X POST http://localhost:3000/unitsTable -H "Content-Type: application/json" -d "{\"id\":4,\"name\":\"Klantenproduct 4\"}"

