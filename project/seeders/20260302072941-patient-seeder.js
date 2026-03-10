'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    const doctors = await queryInterface.sequelize.query(
      `SELECT id FROM "Doctors";`
    );

    const doctorRows = doctors[0];

    await queryInterface.bulkInsert('Patients', [
      { name: 'John Doe', age: 30, doctorId: doctorRows[0].id, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Jane Smith', age: 25, doctorId: doctorRows[1].id, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Michael Lee', age: 40, doctorId: doctorRows[2].id, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Anna Brown', age: 35, doctorId: doctorRows[3].id, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Chris Evans', age: 28, doctorId: doctorRows[4].id, createdAt: new Date(), updatedAt: new Date() }
    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Patients', null, {});
  }
};