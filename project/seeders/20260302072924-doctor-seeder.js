'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('Doctors', [
      { name: 'Dr. Smith', specialization: 'Cardiology', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Dr. John', specialization: 'Neurology', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Dr. Emily', specialization: 'Orthopedics', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Dr. David', specialization: 'Dermatology', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Dr. Sarah', specialization: 'Pediatrics', createdAt: new Date(), updatedAt: new Date() }
    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Doctors', null, {});
  }
};