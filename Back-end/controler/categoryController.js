const CategoryModel = require("../model/category.model")
const  categoryCreateController = async (req, res)=> {
    const isExist = await CategoryModel.findOne({title: req.body.title})

    if (isExist) {
        return res.json({
            status: false,
            message: "This category already exist"
        })
    }

    const newCategory = new CategoryModel(req.body)
    
    await newCategory.save(); 

    return res.json({
            status: true,
            message: "Category Create",
            data: newCategory 
        })
}
const  categoryGetController = async (req, res)=> {

    const categories  = await CategoryModel.find({});
    if (!categories) {
        return res.json({
            status: false,
            message: "not found",
            data: categories 
        })
    }

    return res.json({
            status: true,
            message: "All Categories",
            data: categories 
        })
}
const  categoryUpdateController = async (req, res)=> {
    const isExist = await CategoryModel.findOne({title: req.body.title})

    if (isExist) {
        return res.json({
            status: false,
            message: "This category already exist"
        })
    }

    const newCategory = new CategoryModel(req.body)
    
    await newCategory.save(); 

    return res.json({
            status: true,
            message: "Category Create",
            data: newCategory 
        })
}
const  categoryDeleteController = async (req, res)=> {
    const isExist = await CategoryModel.findOne({title: req.body.title})

    if (isExist) {
        return res.json({
            status: false,
            message: "This category already exist"
        })
    }

    const newCategory = new CategoryModel(req.body)
    
    await newCategory.save(); 

    return res.json({
            status: true,
            message: "Category Create",
            data: newCategory 
        })
}

module.exports = {categoryCreateController, categoryGetController, categoryUpdateController, categoryDeleteController}