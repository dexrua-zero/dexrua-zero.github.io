const candidates = [
 {
  "num": "01",
  "name": "Object transport"
 },
 {
  "num": "02",
  "name": "Object pickup"
 },
 {
  "num": "03",
  "name": "Stable placement and release"
 },
 {
  "num": "04",
  "name": "Thin-handle grasp"
 },
 {
  "num": "05",
  "name": "Surface wiping"
 },
 {
  "num": "06",
  "name": "Hinge closing"
 },
 {
  "num": "07",
  "name": "Stable stacking"
 },
 {
  "num": "08",
  "name": "Hinge opening"
 },
 {
  "num": "09",
  "name": "Lid removal"
 },
 {
  "num": "10",
  "name": "Press activation"
 },
 {
  "num": "11",
  "name": "Toppling"
 },
 {
  "num": "12",
  "name": "Lid closure"
 },
 {
  "num": "13",
  "name": "Planar pushing"
 },
 {
  "num": "14",
  "name": "Drawer closing"
 },
 {
  "num": "15",
  "name": "Mid-air handover"
 },
 {
  "num": "16",
  "name": "Material pouring"
 },
 {
  "num": "17",
  "name": "Drawer opening"
 },
 {
  "num": "18",
  "name": "Granular pouring"
 },
 {
  "num": "19",
  "name": "Sweeping loose objects"
 },
 {
  "num": "20",
  "name": "Rotary adjustment"
 },
 {
  "num": "21",
  "name": "Nested placement"
 },
 {
  "num": "22",
  "name": "Edge pinch"
 },
 {
  "num": "23",
  "name": "Hanging"
 },
 {
  "num": "24",
  "name": "Cooperative transport"
 },
 {
  "num": "25",
  "name": "Liquid pouring"
 },
 {
  "num": "26",
  "name": "Cooperative placement"
 },
 {
  "num": "27",
  "name": "Cooperative lifting"
 },
 {
  "num": "28",
  "name": "Cable routing"
 },
 {
  "num": "29",
  "name": "Zipper pulling"
 },
 {
  "num": "30",
  "name": "Stabilize and manipulate"
 },
 {
  "num": "31",
  "name": "Thread loosening"
 },
 {
  "num": "32",
  "name": "Material stirring"
 },
 {
  "num": "33",
  "name": "Press shaping"
 },
 {
  "num": "34",
  "name": "Line folding"
 },
 {
  "num": "35",
  "name": "Material cutting"
 },
 {
  "num": "36",
  "name": "Tool-mediated pushing"
 },
 {
  "num": "37",
  "name": "Liquid stirring"
 },
 {
  "num": "38",
  "name": "Axial insertion"
 },
 {
  "num": "39",
  "name": "Pivot-assisted flipping"
 },
 {
  "num": "40",
  "name": "Granular scooping"
 },
 {
  "num": "41",
  "name": "Cooperative handle grasp"
 },
 {
  "num": "42",
  "name": "Path drawing"
 },
 {
  "num": "43",
  "name": "Cloth-edge lifting"
 },
 {
  "num": "44",
  "name": "Unfolding and flattening"
 },
 {
  "num": "45",
  "name": "Cable coiling"
 },
 {
  "num": "46",
  "name": "Granular sieving"
 },
 {
  "num": "47",
  "name": "Granular stirring"
 },
 {
  "num": "48",
  "name": "Material scooping"
 },
 {
  "num": "49",
  "name": "Object rolling"
 },
 {
  "num": "50",
  "name": "Direct striking"
 },
 {
  "num": "51",
  "name": "Planar alignment"
 },
 {
  "num": "52",
  "name": "Tool-mediated pressing"
 },
 {
  "num": "53",
  "name": "Toss placement"
 },
 {
  "num": "54",
  "name": "Fixture manipulation"
 },
 {
  "num": "55",
  "name": "Load-preserving transport"
 },
 {
  "num": "56",
  "name": "Moving-object interception"
 },
 {
  "num": "57",
  "name": "Cable weaving"
 },
 {
  "num": "58",
  "name": "Cooperative folding"
 },
 {
  "num": "59",
  "name": "Cooperative stacking"
 },
 {
  "num": "60",
  "name": "Cooperative nesting"
 },
 {
  "num": "61",
  "name": "Cooperative unfolding"
 },
 {
  "num": "62",
  "name": "Cooperative edge grasp"
 },
 {
  "num": "63",
  "name": "Cooperative load-preserving transport"
 },
 {
  "num": "64",
  "name": "Axial extraction"
 },
 {
  "num": "65",
  "name": "Cooperative alignment"
 },
 {
  "num": "66",
  "name": "Tool-mediated striking"
 }
];
const sourceReplays = [
 {
  "id": "trace12",
  "title": "Sweep blocks into a dustpan",
  "set": "Source replay",
  "kind": "replay"
 },
 {
  "id": "trace13",
  "title": "Intercept a moving block",
  "set": "Source replay",
  "kind": "replay"
 },
 {
  "id": "trace14",
  "title": "Fold a towel",
  "set": "Source replay",
  "kind": "replay"
 }
];
const inventory = [
 {
  "num": "01",
  "paper": "01",
  "name": "Object transport",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand carries a grasped object to a new position.",
  "clips": [
   "practice/bcb62ef6e7bd37a0b1",
   "practice/967aa17a29a2be4250",
   "practice/2fe2e139e81bd7283d",
   "practice/2abd2b323437ed2e19",
   "practice/35646ae536c1911bd1",
   "practice/dc1030229e4e223c1c",
   "practice/34d20c8975db43b23b"
  ]
 },
 {
  "num": "02",
  "paper": "02",
  "name": "Object pickup",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "Watch the fingers close and lift the object clear of its support.",
  "clips": [
   "tiny13_ball_10_L",
   "tiny13_ball_08_R",
   "practice/34d20c8975db43b23b",
   "practice/2fe2e139e81bd7283d",
   "practice/2abd2b323437ed2e19",
   "practice/35646ae536c1911bd1",
   "practice/dc1030229e4e223c1c"
  ]
 },
 {
  "num": "03",
  "paper": "03",
  "name": "Stable placement and release",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "Watch the fingers open once the destination supports the object.",
  "clips": [
   "practice/dc1030229e4e223c1c",
   "practice/2abd2b323437ed2e19",
   "practice/2fe2e139e81bd7283d",
   "practice/35646ae536c1911bd1",
   "practice/34d20c8975db43b23b"
  ]
 },
 {
  "num": "04",
  "paper": "04",
  "name": "Thin-handle grasp",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The fingers wrap around a narrow tool handle and control its angle.",
  "clips": [
   "practice/f769cccd92836a80e4",
   "practice/65b91f41e6de70a64a",
   "practice/8a67573d07f3204bb0",
   "practice/aa8ad6bc66b6321a69"
  ]
 },
 {
  "num": "05",
  "paper": "06",
  "name": "Hinge closing",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand guides a panel back along its hinge.",
  "clips": [
   "hinge_close_source"
  ]
 },
 {
  "num": "06",
  "paper": "07",
  "name": "Stable stacking",
  "role": "S",
  "scope": "source",
  "match": "Benchmark replay",
  "note": "Balance one block on another and release it.",
  "clips": [
   "stack_blocks"
  ]
 },
 {
  "num": "07",
  "paper": "08",
  "name": "Hinge opening",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand keeps contact as the panel swings outward.",
  "clips": [
   "hinge_open_source"
  ]
 },
 {
  "num": "08",
  "paper": "10",
  "name": "Press activation",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "A fingertip moves a key through its activation stroke.",
  "clips": [
   "practice/9c0e8a0cee7b32c21d",
   "practice/ba86879b929cd03bc2",
   "practice/8624115f2d7455ce9e",
   "practice/d7e0f354fa7a115b14"
  ]
 },
 {
  "num": "09",
  "paper": "13",
  "name": "Planar pushing",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand moves an object across its support by pushing.",
  "clips": [
   "practice/29b71ab1a8fbe05758",
   "practice/8bba60b1e80c142751",
   "practice/3c6238c51058cb4d9b"
  ]
 },
 {
  "num": "10",
  "paper": "14",
  "name": "Drawer closing",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand pushes the drawer inward along its rails.",
  "clips": [
   "drawer_close_source"
  ]
 },
 {
  "num": "11",
  "paper": "15",
  "name": "Mid-air handover",
  "role": "H",
  "scope": "source",
  "match": "Training",
  "note": "The hands practice passing an object in mid-air. Select a recording to see its outcome.",
  "clips": [
   "practice/aa8ad6bc66b6321a69",
   "practice/3b0b67a8ae2ad33dd9",
   "practice/6fb743e50d7f3676b3"
  ]
 },
 {
  "num": "12",
  "paper": "17",
  "name": "Drawer opening",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand pulls the drawer outward along its rails.",
  "clips": [
   "drawer_open_source"
  ]
 },
 {
  "num": "13",
  "paper": "18",
  "name": "Granular pouring",
  "role": "S",
  "scope": "conditional",
  "match": "Benchmark replay",
  "note": "The replay shows balls falling into a vase. Source setup — The vessel tips around a pivot to pour beads.",
  "clips": [
   "pour_balls_into_vase"
  ]
 },
 {
  "num": "14",
  "paper": "19",
  "name": "Sweeping loose objects",
  "role": "S",
  "scope": "conditional",
  "match": "Source replay",
  "note": "This reconstruction shows the block trajectories. Source setup — The tool is fixed to the hand. The evaluation checks contact with loose pieces.",
  "clips": [
   "trace12"
  ]
 },
 {
  "num": "15",
  "paper": "20",
  "name": "Rotary adjustment",
  "role": "S",
  "scope": "source",
  "match": "Training",
  "note": "The hand rotates a control around a fixed axis.",
  "clips": [
   "knob_source",
   "practice/24e0f1c629846ad3ed"
  ]
 },
 {
  "num": "16",
  "paper": "21",
  "name": "Nested placement",
  "role": "S",
  "scope": "source",
  "match": "Benchmark replay",
  "note": "Lower one bowl into another and release it.",
  "clips": [
   "stack_bowls"
  ]
 },
 {
  "num": "17",
  "paper": "22",
  "name": "Edge pinch",
  "role": "S",
  "scope": "source",
  "match": "Benchmark replay",
  "note": "Watch the grasp at the rim before the bowl lifts.",
  "clips": [
   "stack_bowls"
  ]
 },
 {
  "num": "18",
  "paper": "30",
  "name": "Stabilize and manipulate",
  "role": "A",
  "scope": "conditional",
  "match": "Benchmark replay",
  "note": "One hand holds the receiver while the other positions the tube. Source setup — The cup and peg setup uses simulator poses.",
  "clips": [
   "insert_tubes"
  ]
 },
 {
  "num": "19",
  "paper": "36",
  "name": "Tool-mediated pushing",
  "role": "S",
  "scope": "conditional",
  "match": "Benchmark replay",
  "note": "The set square pushes blocks into a row. Source setup — The implement starts attached to the hand.",
  "clips": [
   "align_blocks"
  ]
 },
 {
  "num": "20",
  "paper": "38",
  "name": "Axial insertion",
  "role": "S",
  "scope": "conditional",
  "match": "Training",
  "note": "The hand aligns the peg with the socket and advances along its axis. Source setup — Insertion starts from a prepared grasp or stabilized fixture.",
  "clips": [
   "practice/0b52209e2a1e1758e4",
   "practice/d4c2e38087ed960243",
   "practice/1ec78fba74616b5cb3"
  ]
 },
 {
  "num": "21",
  "paper": "54",
  "name": "Fixture manipulation",
  "role": "S",
  "scope": "conditional",
  "match": "Training",
  "note": "The fingers apply opposing forces to a spring fixture. Source setup — The source controller squeezes a fixture.",
  "clips": [
   "practice/4b541b83818f191d36",
   "practice/3c5eec71135efd8b39"
  ]
 },
 {
  "num": "22",
  "paper": "56",
  "name": "Moving-object interception",
  "role": "S",
  "scope": "source",
  "match": "Source replay",
  "note": "The hand tracks a moving block on the conveyor and lifts it.",
  "clips": [
   "trace13"
  ]
 },
 {
  "num": "23",
  "paper": "58",
  "name": "Cooperative folding",
  "role": "B",
  "scope": "conditional",
  "match": "Source replay",
  "note": "The hands bring the towel corners together. Source setup — The towel has known corners. The source setup disables robot-to-robot collisions.",
  "clips": [
   "trace14"
  ]
 },
 {
  "num": "24",
  "paper": "66",
  "name": "Tool-mediated striking",
  "role": "S",
  "scope": "conditional",
  "match": "Benchmark replay",
  "note": "The tool strikes a xylophone key. Source setup — The source setup uses an attached tool.",
  "clips": [
   "play_Xylophone"
  ]
 }
];
