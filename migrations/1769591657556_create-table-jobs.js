exports.up = (pgm) => {
  pgm.createTable('jobs', {
    id: { type: 'VARCHAR(50)', primaryKey: true },
    title: { type: 'VARCHAR(200)', notNull: true },
    description: { type: 'TEXT', notNull: true },
    requirements: { type: 'TEXT' },
    salary_min: { type: 'BIGINT' },
    salary_max: { type: 'BIGINT' },
    location: { type: 'VARCHAR(150)' },
    job_type: { type: 'VARCHAR(50)' },
    status: { type: 'VARCHAR(20)', notNull: true, default: 'open' },
    company_id: {
      type: 'VARCHAR(50)',
      notNull: true,
      references: '"companies"',
      onDelete: 'CASCADE',
    },
    category_id: {
      type: 'VARCHAR(50)',
      references: '"categories"',
      onDelete: 'SET NULL',
    },
    created_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
    updated_at: { type: 'TIMESTAMP', notNull: true, default: pgm.func('current_timestamp') },
  });
};

exports.down = (pgm) => {
  pgm.dropTable('jobs');
};
