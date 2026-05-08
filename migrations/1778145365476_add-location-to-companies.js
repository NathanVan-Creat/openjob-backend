exports.up = (pgm) => {
  pgm.addColumn('companies', {
    location: { type: 'TEXT', notNull: false }
  });
};

exports.down = (pgm) => {
  pgm.dropColumn('companies', 'location');
};