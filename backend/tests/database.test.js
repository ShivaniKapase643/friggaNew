const mongoose = require('mongoose');
const connectDatabase = require('../config/db');

describe('database connection setup', () => {
  afterEach(() => jest.restoreAllMocks());

  it('fails clearly when MongoDB cannot be reached', async () => {
    const connectionError = new Error('connection refused');
    const connect = jest.spyOn(mongoose, 'connect').mockRejectedValueOnce(connectionError);

    await expect(connectDatabase('mongodb://unreachable.invalid/jobtrack')).rejects.toBe(connectionError);
    expect(connect).toHaveBeenCalledWith('mongodb://unreachable.invalid/jobtrack', { serverSelectionTimeoutMS: 10000 });
  });
});
