'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    const patients = await queryInterface.sequelize.query(
      `SELECT id FROM "Patients";`
    );

    const patientRows = patients[0];

    await queryInterface.bulkInsert('Prescriptions', [
      { medicine: 'Paracetamol', dosage: '500mg', patientId: patientRows[0].id, createdAt: new Date(), updatedAt: new Date() },
      { medicine: 'Ibuprofen', dosage: '200mg', patientId: patientRows[1].id, createdAt: new Date(), updatedAt: new Date() },
      { medicine: 'Amoxicillin', dosage: '250mg', patientId: patientRows[2].id, createdAt: new Date(), updatedAt: new Date() },
      { medicine: 'Cetirizine', dosage: '10mg', patientId: patientRows[3].id, createdAt: new Date(), updatedAt: new Date() },
      { medicine: 'Metformin', dosage: '500mg', patientId: patientRows[4].id, createdAt: new Date(), updatedAt: new Date() }
    ]);

  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Prescriptions', null, {});
  }
};