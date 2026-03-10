'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    // Add new column
    await queryInterface.addColumn('Patients', 'patientCode', {
      type: Sequelize.STRING,
      allowNull: true
    });

    // Update existing rows with P0001, P0002...
    const patients = await queryInterface.sequelize.query(
      `SELECT id FROM "Patients" ORDER BY "createdAt";`
    );

    const patientRows = patients[0];

    for (let i = 0; i < patientRows.length; i++) {
      const code = `P${String(i + 1).padStart(4, '0')}`;

      await queryInterface.sequelize.query(
        `UPDATE "Patients"
         SET "patientCode" = '${code}'
         WHERE id = '${patientRows[i].id}'`
      );
    }

    // Make column NOT NULL + UNIQUE
    await queryInterface.changeColumn('Patients', 'patientCode', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });

  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('Patients', 'patientCode');
  }
};