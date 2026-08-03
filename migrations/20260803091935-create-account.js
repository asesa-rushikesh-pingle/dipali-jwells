'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Accounts', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      accountType: {
        type: Sequelize.STRING
      },
      goldBalance: {
        type: Sequelize.STRING
      },
      goldBalanceType: {
        type: Sequelize.STRING
      },
      silverBalance: {
        type: Sequelize.STRING
      },
      silverBalanceType: {
        type: Sequelize.STRING
      },
      amountBalance: {
        type: Sequelize.STRING
      },
      amountBalanceType: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING
      },
      code: {
        type: Sequelize.STRING
      },
      category: {
        type: Sequelize.STRING
      },
      businessName: {
        type: Sequelize.STRING
      },
      type: {
        type: Sequelize.STRING
      },
      contactPerson: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING
      },
      firstName: {
        type: Sequelize.STRING
      },
      lastName: {
        type: Sequelize.STRING
      },
      mobile: {
        type: Sequelize.STRING
      },
      alternateMobile: {
        type: Sequelize.STRING
      },
      alternateName: {
        type: Sequelize.STRING
      },
      email: {
        type: Sequelize.STRING
      },
      dob: {
        type: Sequelize.STRING
      },
      gender: {
        type: Sequelize.STRING
      },
      addressOne: {
        type: Sequelize.STRING
      },
      addressTwo: {
        type: Sequelize.STRING
      },
      city: {
        type: Sequelize.STRING
      },
      state: {
        type: Sequelize.STRING
      },
      pincode: {
        type: Sequelize.STRING
      },
      // bankName: {
      //   type: Sequelize.STRING
      // },
      // accountHolderName: {
      //   type: Sequelize.STRING
      // },
      // accountNumber: {
      //   type: Sequelize.STRING
      // },
      // ifscCode: {
      //   type: Sequelize.STRING
      // },
      // branchName: {
      //   type: Sequelize.STRING
      // },
      // bankAccountType: {
      //   type: Sequelize.STRING
      // },
      // panNo: {
      //   type: Sequelize.STRING
      // },
      // gstNo: {
      //   type: Sequelize.STRING
      // },
      // gstType: {
      //   type: Sequelize.STRING
      // },
      // taxCategory: {
      //   type: Sequelize.STRING
      // },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Accounts');
  }
};