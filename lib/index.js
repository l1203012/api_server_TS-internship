"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const memory_1 = require("./memory");
// https://www.npmjs.com/package/express
const exp = (0, express_1.default)();
exp.use(express_1.default.json());
// create
exp.post("/unitsTable", (req, res) => {
    const newUnit = req.body;
    memory_1.unitsTable.push(newUnit);
    res.status(201).json(newUnit);
});
// read
exp.get("/unitsTable", (req, res) => {
    res.json(memory_1.unitsTable); // all items
});
exp.get("/unitsTable/:id", (req, res) => {
    const id = Number(req.params.id);
    const unit = memory_1.unitsTable.find((u) => u.id === id); // find one by id
    if (unit) {
        res.json(unit);
    }
    else {
        res.status(404).send("You probably missed something, try again with another item");
    }
});
// update
exp.put("/unitsTable/:id", (req, res) => {
    const id = Number(req.params.id);
    const unit = memory_1.unitsTable.find(i => i.id === id);
    if (unit) {
        unit.name = req.body.name; // update properties
        res.json(unit); // return updated item
    }
    else
        res.status(404).json({ message: "You probably missed something, try again with another item" });
});
// delete
exp.delete("/unitsTable/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = memory_1.unitsTable.findIndex(i => i.id === id);
    if (index !== -1) { // checking for that index
        const deletedUnit = memory_1.unitsTable.splice(index, 1)[0]; // remove item from array just as Deleted
        res.json(deletedUnit);
    }
    else {
        res.status(404).json({ message: "You probably missed something, try again with another item" });
    }
});
exp.listen(3000, () => {
    console.log(`Server running at http://localhost:3000`);
});
