const LostFound = require("../models/LostFound");


// CREATE LOST/FOUND ITEM

const createLostFoundItem = async (req, res) => {

  try {

    const {
      title,
      type,
      description,
      location,
      contact
    } = req.body;


    // CLEAN VALUES

    const cleanTitle =
      typeof title === "string"
        ? title.trim()
        : "";


    const cleanType =
      typeof type === "string"
        ? type.trim().toLowerCase()
        : "";


    const cleanDescription =
      typeof description === "string"
        ? description.trim()
        : "";


    const cleanLocation =
      typeof location === "string"
        ? location.trim()
        : "";


    const cleanContact =
      typeof contact === "string"
        ? contact.trim()
        : "";


    // REQUIRED FIELD VALIDATION

    if (
      !cleanTitle ||
      !cleanType ||
      !cleanDescription ||
      !cleanLocation ||
      !cleanContact
    ) {

      return res.status(400).json({
        message:
          "Please fill all required fields."
      });

    }


    // TITLE VALIDATION

    if (
      cleanTitle.length < 3 ||
      cleanTitle.length > 100
    ) {

      return res.status(400).json({
        message:
          "Title must be between 3 and 100 characters."
      });

    }


    // TYPE VALIDATION

    const allowedTypes = [
      "lost",
      "found"
    ];


    if (
      !allowedTypes.includes(
        cleanType
      )
    ) {

      return res.status(400).json({
        message:
          "Type must be either lost or found."
      });

    }


    // DESCRIPTION VALIDATION

    if (
      cleanDescription.length < 5 ||
      cleanDescription.length > 1000
    ) {

      return res.status(400).json({
        message:
          "Description must be between 5 and 1000 characters."
      });

    }


    // LOCATION VALIDATION

    if (
      cleanLocation.length < 2 ||
      cleanLocation.length > 150
    ) {

      return res.status(400).json({
        message:
          "Location must be between 2 and 150 characters."
      });

    }


    // CONTACT VALIDATION

    if (
      cleanContact.length < 3 ||
      cleanContact.length > 100
    ) {

      return res.status(400).json({
        message:
          "Contact information must be between 3 and 100 characters."
      });

    }


    // CREATE ITEM AND LINK TO LOGGED-IN USER

    const item =
      await LostFound.create({

        title:
          cleanTitle,

        type:
          cleanType,

        description:
          cleanDescription,

        location:
          cleanLocation,

        contact:
          cleanContact,

        owner:
          req.user._id

      });


    return res.status(201).json({

      message:
        "Item created successfully.",

      item

    });

  } catch (error) {

    console.error(
      "Create Lost & Found Error:",
      error
    );


    // MONGOOSE VALIDATION ERROR

    if (
      error.name === "ValidationError"
    ) {

      const message =
        Object.values(
          error.errors
        )
          .map(
            item => item.message
          )
          .join(" ");


      return res.status(400).json({
        message
      });

    }


    return res.status(500).json({

      message:
        "Failed to create item."

    });

  }

};


// GET ALL LOST/FOUND ITEMS

const getLostFoundItems = async (req, res) => {

  try {

    const items =
      await LostFound.find()

        .populate(
          "owner",
          "name email department year"
        )

        .sort({
          createdAt: -1
        });


    return res.status(200).json({

      count:
        items.length,

      items

    });

  } catch (error) {

    console.error(
      "Get Lost & Found Error:",
      error
    );


    return res.status(500).json({

      message:
        "Failed to fetch items."

    });

  }

};


module.exports = {

  createLostFoundItem,

  getLostFoundItems

};