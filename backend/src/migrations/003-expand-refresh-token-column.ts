import { DataTypes } from "sequelize";
import type { Migration } from "./types";

const migration: Migration = {
  name: "003-expand-refresh-token-column",
  async up({ queryInterface }) {
    await queryInterface.changeColumn("users", "refreshToken", {
      type: DataTypes.TEXT,
      allowNull: true,
    });
  },
  async down({ queryInterface }) {
    await queryInterface.changeColumn("users", "refreshToken", {
      type: DataTypes.STRING(255),
      allowNull: true,
    });
  },
};

export default migration;
