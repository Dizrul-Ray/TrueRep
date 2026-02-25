import { z } from 'zod';

export const eventFilterSchema = z.object({
  q: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  minFee: z.coerce.number().optional(),
  maxFee: z.coerce.number().optional(),
  juried: z.enum(['yes', 'no']).optional(),
  electricity: z.enum(['yes', 'no']).optional(),
  start: z.string().optional(),
  end: z.string().optional(),
  sort: z.enum(['soonest', 'deadline', 'cheapest', 'newest']).default('soonest')
});

export const createEventSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  startDate: z.string(),
  endDate: z.string(),
  deadline: z.string(),
  fee: z.number().min(0),
  city: z.string().min(2),
  state: z.string().min(2),
  addressLine1: z.string().min(2),
  postalCode: z.string().min(2),
  lat: z.number(),
  lng: z.number(),
  categories: z.array(z.string()).min(1),
  amenities: z.array(z.string()).default([]),
  applicationType: z.enum(['IN_APP', 'EXTERNAL']),
  externalApplyUrl: z.string().url().optional()
});
