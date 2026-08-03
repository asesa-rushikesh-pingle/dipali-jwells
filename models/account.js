'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Account extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Account.init({
    accountType: DataTypes.STRING(50),
    goldBalance: DataTypes.STRING(50),
    goldBalanceType: DataTypes.STRING(50),
    silverBalance: DataTypes.STRING(50),
    silverBalanceType: DataTypes.STRING(50),
    amountBalance: DataTypes.STRING(50),
    amountBalanceType: DataTypes.STRING(50),
    name: DataTypes.STRING(50),
    code: DataTypes.STRING(50),
    category: DataTypes.STRING(50),
    businessName: DataTypes.STRING(50),
    type: DataTypes.STRING(50),
    contactPerson: DataTypes.STRING(50),
    status: DataTypes.STRING(50),
    firstName: DataTypes.STRING(50),
    lastName: DataTypes.STRING(50),
    mobile: DataTypes.STRING(50),
    alternateMobile: DataTypes.STRING(50),
    alternateName: DataTypes.STRING(50),
    email: DataTypes.STRING(50),
    dob: DataTypes.STRING(50),
    gender: DataTypes.STRING(50),
    addressOne: DataTypes.TEXT,
    addressTwo: DataTypes.TEXT,
    city: DataTypes.STRING(50),
    state: DataTypes.STRING(50),
    pincode: DataTypes.STRING(50),
    // bankName: DataTypes.STRING(50),
    // accountHolderName: DataTypes.STRING(50),
    // accountNumber: DataTypes.STRING(50),
    // ifscCode: DataTypes.STRING(50),
    // branchName: DataTypes.STRING(50),
    // bankAccountType: DataTypes.STRING(50),
    // panNo: DataTypes.STRING(50),
    // gstNo: DataTypes.STRING(50),
    // gstType: DataTypes.STRING(50),
    // taxCategory: DataTypes.STRING(50)
  }, {
    sequelize,
    modelName: 'Account',
  });
  return Account;
};