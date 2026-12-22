jest.mock('../models/Application', () => {
  const Application = jest.fn();
  Object.assign(Application, {
    JOB_TYPES: ['Full-time', 'Internship', 'Part-time'],
    STATUSES: ['Applied', 'Interview', 'Selected', 'Rejected'],
    create: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn(),
    countDocuments: jest.fn(),
    aggregate: jest.fn(),
  });
  return Application;
});

const request = require('supertest');
const Application = require('../models/Application');
const { app } = require('../server');

const id = '507f1f77bcf86cd799439011';
const record = {
  companyName: 'Northstar Labs',
  jobRole: 'Frontend Engineer',
  location: 'Remote',
  jobType: 'Full-time',
  appliedDate: '2026-03-12',
  status: 'Applied',
  applicationLink: 'https://example.com/careers',
  notes: 'Follow up next week',
};

beforeEach(() => {
  jest.clearAllMocks();
  Application.create.mockResolvedValue({ ...record, _id: id });
  Application.find.mockReturnValue({ sort: jest.fn().mockResolvedValue([{ ...record, _id: id }]) });
  Application.findById.mockResolvedValue({ ...record, _id: id });
  Application.findByIdAndUpdate.mockResolvedValue({ ...record, status: 'Interview', _id: id });
  Application.findByIdAndDelete.mockResolvedValue({ ...record, id });
  Application.countDocuments.mockResolvedValue(1);
  Application.aggregate.mockResolvedValue([{ _id: 'Applied', count: 1 }]);
});

describe('application REST API', () => {
  it('creates, lists, and retrieves an application through the routes', async () => {
    const created = await request(app).post('/api/applications').send(record).expect(201);
    expect(created.body).toMatchObject({ success: true, data: { companyName: record.companyName } });

    const list = await request(app).get('/api/applications').expect(200);
    expect(list.body.count).toBe(1);
    expect(Application.find).toHaveBeenCalledWith({});

    const detail = await request(app).get(`/api/applications/${id}`).expect(200);
    expect(detail.body.data.jobRole).toBe(record.jobRole);
    expect(Application.findById).toHaveBeenCalledWith(id);
  });

  it('validates required fields, status values, and application URLs', async () => {
    await request(app).post('/api/applications').send({}).expect(400);
    await request(app).post('/api/applications').send({ ...record, status: 'In progress' }).expect(400);
    await request(app).post('/api/applications').send({ ...record, applicationLink: 'not-a-url' }).expect(400);
    expect(Application.create).not.toHaveBeenCalled();
  });

  it('builds case-insensitive search and combined status/job-type filters', async () => {
    const result = await request(app).get('/api/applications').query({ q: 'NORTHSTAR', status: 'Applied', jobType: 'Full-time' }).expect(200);
    expect(result.body.count).toBe(1);
    const query = Application.find.mock.calls[0][0];
    expect(query.status).toBe('Applied');
    expect(query.jobType).toBe('Full-time');
    expect(query.$or[0].companyName).toEqual({ $regex: 'NORTHSTAR', $options: 'i' });
  });

  it('rejects invalid filters', async () => {
    await request(app).get('/api/applications').query({ status: 'Pending' }).expect(400);
    await request(app).get('/api/applications').query({ jobType: 'Contract' }).expect(400);
  });

  it('updates, returns dynamic statistics, and deletes an application', async () => {
    await request(app).put(`/api/applications/${id}`).send({ status: 'Interview' }).expect(200);
    expect(Application.findByIdAndUpdate).toHaveBeenCalledWith(id, { status: 'Interview' }, { new: true, runValidators: true });
    Application.aggregate.mockResolvedValue([{ _id: 'Interview', count: 1 }]);

    const stats = await request(app).get('/api/applications/stats').expect(200);
    expect(stats.body.data).toMatchObject({ total: 1, applied: 0, interview: 1, selected: 0, rejected: 0 });

    await request(app).delete(`/api/applications/${id}`).expect(200);
    expect(Application.findByIdAndDelete).toHaveBeenCalledWith(id);
  });

  it('returns clear errors for malformed and missing ids', async () => {
    await request(app).get('/api/applications/not-an-id').expect(400);
    await request(app).put('/api/applications/not-an-id').send({ status: 'Applied' }).expect(400);
    Application.findById.mockResolvedValue(null);
    await request(app).get(`/api/applications/${id}`).expect(404);
    Application.findByIdAndDelete.mockResolvedValue(null);
    await request(app).delete(`/api/applications/${id}`).expect(404);
  });
});
