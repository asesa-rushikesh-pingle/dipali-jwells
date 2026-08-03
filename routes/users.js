var express = require('express');
var router = express.Router();
const { User,Account} = require("../models");
const multer  = require('multer')
const bcrypt = require('bcrypt');
const crypto = require("crypto");
const Razorpay = require("razorpay");
const axios = require("axios");
const nodemailer = require('nodemailer');
const db = require("../models");
const { Op } = require("sequelize");


// const admin = require("../firebase");
// const { getMessaging } = require("../firebase");




//  const key_id = "rzp_test_SZJs8LheVmP8lm";
//     const key_secret = "sUV0Ln2hRvLhVP6JtVOQXupw";

// const razorpay = new Razorpay({
//   key_id: key_id,
//   key_secret: key_secret,
  
// });
// const WEBHOOK_SECRET = "mySuperSecret123@razorpay";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// register user 
router.post('/register',async function(req, res, next) {

  try {
    const {
        firstName,
        lastName,
        userName,
        password,
        userRole
    } = req.body;

    // Check username
    const userExists = await User.findOne({
        where: { userName }
    });

    if (userExists) {
        return res.status(400).json({
            success: false,
            message: "Username already exists"
        });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        firstName,
        lastName,
        userName,
        password: hashedPassword,
        userRole
    });

    return res.status(201).json({
        status: true,
        message: "User registered successfully",
        data: user
    });

} catch (error) {
    return res.status(500).json({
        status: false,
        message: error.message
    });
}

});


// Login
router.post('/login',async function(req, res, next) {
  try {

    const {
        userName,
        password
    } = req.body;

    const user = await User.findOne({
        where: {
            userName
        }
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "Invalid Username"
        });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid Password"
        });
    }

  

   

    return res.json({
        status: true,
        data: user
    });

} catch (error) {

    return res.status(500).json({
      status: false,
        message: error.message
    });

}
});


// User List
router.get('/list',async function(req, res, next) {

  try {

    const users = await User.findAll({
        attributes: {
            exclude: ['password']
        },
        order: [['id', 'DESC']]
    });

    return res.json({
        status: true,
        data: users
    });

    } catch (error) {

        return res.status(500).json({
            status: false,
            message: error.message
        });

    }

});


// Update User
router.post('/update/:id',async function(req, res, next) {
  try {

    const id = req.params.id;

    const {
        firstName,
        lastName,
        userRole,
        password,
       
        
    } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

  

    let hashedPassword = user.password;

    if (password) {
        hashedPassword = await bcrypt.hash(password, 10);
    }

    await user.update({
        firstName,
        lastName,
        password: hashedPassword,
        userRole
    });

    return res.json({
        success: true,
        message: "User updated successfully",
        data: user
    });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
});

// Update User
router.get('/getDetails/:id',async function(req, res, next) {
  try {

    const id = req.params.id;

   

    const user = await User.findByPk(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

  

    
    return res.json({
        success: true,
        message: "User found successfully",
        data: user
    });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
});

// account creation flow 
// Create Account
router.post('/create-account', async function (req, res, next) {
  try {
    const {
      accountType,
      goldBalance,
      goldBalanceType,
      silverBalance,
      silverBalanceType,
      amountBalance,
      amountBalanceType,
      name,
      code,
      category,
      businessName,
      type,
      contactPerson,
      status,
      firstName,
      lastName,
      mobile,
      alternateMobile,
      alternateName,
      email,
      dob,
      gender,
      addressOne,
      addressTwo,
      city,
      state,
      pincode,
      bankName,
      accountHolderName,
      accountNumber,
      ifscCode,
      branchName,
      panNo,
      gstNo,
      gstType,
      taxCategory
    } = req.body;

    // Check if account code already exists
    if (code) {
      const accountExists = await Account.findOne({
        where: { code }
      });

      if (accountExists) {
        return res.status(400).json({
          status: false,
          message: "Account code already exists"
        });
      }
    }

    const account = await Account.create({
      accountType,
      goldBalance,
      goldBalanceType,
      silverBalance,
      silverBalanceType,
      amountBalance,
      amountBalanceType,
      name,
      code,
      category,
      businessName,
      type,
      contactPerson,
      status,
      firstName,
      lastName,
      mobile,
      alternateMobile,
      alternateName,
      email,
      dob,
      gender,
      addressOne,
      addressTwo,
      city,
      state,
      pincode,
      bankName,
      accountHolderName,
      accountNumber,
      ifscCode,
      branchName,
      panNo,
      gstNo,
      gstType,
      taxCategory
    });

    return res.status(201).json({
      status: true,
      message: "Account created successfully",
      data: account
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
});

// Update Account
router.post('/update-account', async function (req, res, next) {
  try {
    const {
      id,
      accountType,
      goldBalance,
      goldBalanceType,
      silverBalance,
      silverBalanceType,
      amountBalance,
      amountBalanceType,
      name,
      code,
      category,
      businessName,
      type,
      contactPerson,
      status,
      firstName,
      lastName,
      mobile,
      alternateMobile,
      alternateName,
      email,
      dob,
      gender,
      addressOne,
      addressTwo,
      city,
      state,
      pincode,
      bankName,
      accountHolderName,
      accountNumber,
      ifscCode,
      branchName,
      panNo,
      gstNo,
      gstType,
      taxCategory
    } = req.body;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Account id is required"
      });
    }

    // Check if account exists
    const account = await Account.findByPk(id);

    if (!account) {
      return res.status(404).json({
        status: false,
        message: "Account not found"
      });
    }

    // Check if account code already exists for another account
    if (code) {
      const accountExists = await Account.findOne({
        where: {
          code,
          id: {
            [Op.ne]: id
          }
        }
      });

      if (accountExists) {
        return res.status(400).json({
          status: false,
          message: "Account code already exists"
        });
      }
    }

    await account.update({
      accountType,
      goldBalance,
      goldBalanceType,
      silverBalance,
      silverBalanceType,
      amountBalance,
      amountBalanceType,
      name,
      code,
      category,
      businessName,
      type,
      contactPerson,
      status,
      firstName,
      lastName,
      mobile,
      alternateMobile,
      alternateName,
      email,
      dob,
      gender,
      addressOne,
      addressTwo,
      city,
      state,
      pincode,
      bankName,
      accountHolderName,
      accountNumber,
      ifscCode,
      branchName,
      panNo,
      gstNo,
      gstType,
      taxCategory
    });

    return res.status(200).json({
      status: true,
      message: "Account updated successfully",
      data: account
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
});

// get account details 
// Get Account Details
router.post('/account-details', async function (req, res, next) {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Account id is required"
      });
    }

    const account = await Account.findByPk(id);

    if (!account) {
      return res.status(404).json({
        status: false,
        message: "Account not found"
      });
    }

    return res.status(200).json({
      status: true,
      message: "Account details fetched successfully",
      data: account
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
});

// account listing api 
// Account Listing
router.post('/account-list', async function (req, res, next) {
  try {
    const {
      page = 1,
      limit = 10,
      search = ""
    } = req.body;

    const offset = (page - 1) * limit;

    const whereCondition = {};

    if (search) {
      whereCondition[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { businessName: { [Op.like]: `%${search}%` } },
        { code: { [Op.like]: `%${search}%` } },
        { mobile: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } }
      ];
    }

    const { count, rows } = await Account.findAndCountAll({
      where: whereCondition,
      order: [["id", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    return res.status(200).json({
      status: true,
      message: "Account list fetched successfully",
      totalRecords: count,
      currentPage: parseInt(page),
      totalPages: Math.ceil(count / limit),
      data: rows
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
});

// delete account api 
// Delete Account
router.post('/delete-account', async function (req, res, next) {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Account id is required"
      });
    }

    const account = await Account.findByPk(id);

    if (!account) {
      return res.status(404).json({
        status: false,
        message: "Account not found"
      });
    }

    await account.destroy();

    return res.status(200).json({
      status: true,
      message: "Account deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
});








module.exports = router;
