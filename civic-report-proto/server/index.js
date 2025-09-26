// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// connect to MongoDB
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/civic-proto';
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=>console.log('MongoDB connected'))
  .catch(e=>console.error(e));

// model
const Complaint = require('./models/Complaint');

// ensure uploads dir
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// multer for file uploads
const storage = multer.diskStorage({
  destination: (req,file,cb) => cb(null, uploadDir),
  filename: (req,file,cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// simple demo classifier (naive)
function simpleClassifier(text, chosenCategory) {
  const txt = (text || '').toLowerCase();
  if (txt.includes('pothole') || txt.includes('road')) return { category: 'Road Damage', isValid: true };
  if (txt.includes('sewage') || txt.includes('garbage')) return { category: 'Sanitation', isValid: true };
  if (txt.includes('power') || txt.includes('electric')) return { category: 'Electricity', isValid: true };
  return { category: chosenCategory || 'Other', isValid: Math.random() > 0.2 };
}

// POST new complaint
app.post('/api/complaints', upload.single('image'), async (req, res) => {
  try {
    const { description, category, lat, lng, address } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const cls = simpleClassifier(description, category);
    const doc = new Complaint({
      description,
      category: cls.category,
      imageUrl,
      location: { lat: lat ? parseFloat(lat) : null, lng: lng ? parseFloat(lng) : null, address },
      isValid: cls.isValid
    });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

// GET all complaints
app.get('/api/complaints', async (req,res) => {
  const docs = await Complaint.find().sort({ createdAt: -1 });
  res.json(docs);
});

// PATCH to update status (resolve)
app.patch('/api/complaints/:id', async (req,res) => {
  const { status } = req.body;
  const doc = await Complaint.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(doc);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
