'use server';

import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { appointmentSchema, type AppointmentInput } from '@/lib/validations/appointment';

export async function getAppointments(status?: string) {
  try {
    const appointments = await prisma.appointment.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
    return appointments;
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return [];
  }
}

export async function getAppointment(id: string) {
  try {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });
    return appointment;
  } catch (error) {
    console.error('Error fetching appointment:', error);
    return null;
  }
}

export async function createAppointment(data: AppointmentInput) {
  try {
    const validatedData = appointmentSchema.parse(data);

    const appointment = await prisma.appointment.create({
      data: {
        ...validatedData,
        requestedDate: data.requestedDate ? new Date(data.requestedDate) : null,
        status: 'PENDING',
      },
    });

    revalidatePath('/admin/rendez-vous');
    
    return { success: true, appointment };
  } catch (error) {
    console.error('Error creating appointment:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function updateAppointmentStatus(id: string, status: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const appointment = await prisma.appointment.update({
      where: { id },
      data: { status },
    });

    revalidatePath('/admin/rendez-vous');
    
    return { success: true, appointment };
  } catch (error) {
    console.error('Error updating appointment status:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function deleteAppointment(id: string) {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    await prisma.appointment.delete({
      where: { id },
    });

    revalidatePath('/admin/rendez-vous');
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting appointment:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}

export async function getDashboardStats() {
  const session = await auth();
  
  if (!session?.user || session.user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  try {
    const [pendingCount, totalAppointments, publishedServices, publishedTestimonies] = await Promise.all([
      prisma.appointment.count({ where: { status: 'PENDING' } }),
      prisma.appointment.count(),
      prisma.service.count({ where: { isPublished: true } }),
      prisma.testimony.count({ where: { isPublished: true } }),
    ]);

    const recentAppointments = await prisma.appointment.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    return {
      pendingCount,
      totalAppointments,
      publishedServices,
      publishedTestimonies,
      recentAppointments,
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return null;
  }
}
