const { Animal } = require('../models');
// For simplicity, image uploads to S3 are omitted in this sample; use the services/s3.js helper in production.

exports.list = async (req, res) =>{
  try{
    const animals = await Animal.findAll({ order:[['id','ASC']] });
    res.json(animals);
  }catch(err){ res.status(500).json({error: err.message}); }
}

exports.get = async (req, res) =>{
  try{
    const a = await Animal.findByPk(req.params.id);
    if(!a) return res.status(404).json({ error: 'Not found' });
    res.json(a);
  }catch(err){ res.status(500).json({ error: err.message }); }
}

exports.create = async (req, res) =>{
  try{
    // if using multer + s3, image_url will be set accordingly
    const payload = req.body;
    const created = await Animal.create(payload);
    res.status(201).json(created);
  }catch(err){ res.status(500).json({ error: err.message }); }
}

exports.update = async (req, res) =>{
  try{
    const a = await Animal.findByPk(req.params.id);
    if(!a) return res.status(404).json({ error: 'Not found' });
    await a.update(req.body);
    res.json(a);
  }catch(err){ res.status(500).json({ error: err.message }); }
}

exports.remove = async (req, res) =>{
  try{
    const a = await Animal.findByPk(req.params.id);
    if(!a) return res.status(404).json({ error: 'Not found' });
    await a.destroy();
    res.json({ success: true });
  }catch(err){ res.status(500).json({ error: err.message }); }
}
