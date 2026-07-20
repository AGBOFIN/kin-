import { getAppointments, updateAppointmentStatus, deleteAppointment } from '@/lib/actions/appointments';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, Check, X, Clock } from 'lucide-react';
import { revalidatePath } from 'next/cache';

export default async function AppointmentsPage() {
  const appointments = await getAppointments();

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
  };

  const statusLabels: Record<string, string> = {
    PENDING: 'En attente',
    CONFIRMED: 'Confirmé',
    CANCELLED: 'Annulé',
    COMPLETED: 'Terminé',
  };

  async function handleUpdateStatus(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    const status = formData.get('status') as string;
    await updateAppointmentStatus(id, status);
    revalidatePath('/admin/rendez-vous');
  }

  async function handleDelete(formData: FormData) {
    'use server';
    const id = formData.get('id') as string;
    await deleteAppointment(id);
    revalidatePath('/admin/rendez-vous');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Rendez-vous</h1>
        <p className="text-muted-foreground">Gérez les demandes de rendez-vous</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tous les rendez-vous ({appointments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {appointments.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun rendez-vous</p>
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold">{appointment.fullName}</h3>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          statusColors[appointment.status]
                        }`}
                      >
                        {statusLabels[appointment.status]}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>Email: {appointment.email}</p>
                      <p>Téléphone: {appointment.phone}</p>
                      {appointment.requestedDate && (
                        <p>Date souhaitée: {new Date(appointment.requestedDate).toLocaleDateString('fr-FR')}</p>
                      )}
                      {appointment.message && (
                        <p className="italic">&ldquo;{appointment.message}&rdquo;</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 ml-4">
                    {appointment.status === 'PENDING' && (
                      <>
                        <form action={handleUpdateStatus}>
                          <input type="hidden" name="id" value={appointment.id} />
                          <input type="hidden" name="status" value="CONFIRMED" />
                          <Button type="submit" variant="ghost" size="sm">
                            <Check className="h-4 w-4 mr-1" />
                            Confirmer
                          </Button>
                        </form>
                        <form action={handleUpdateStatus}>
                          <input type="hidden" name="id" value={appointment.id} />
                          <input type="hidden" name="status" value="CANCELLED" />
                          <Button type="submit" variant="ghost" size="sm">
                            <X className="h-4 w-4 mr-1" />
                            Annuler
                          </Button>
                        </form>
                      </>
                    )}
                    {appointment.status === 'CONFIRMED' && (
                      <form action={handleUpdateStatus}>
                        <input type="hidden" name="id" value={appointment.id} />
                        <input type="hidden" name="status" value="COMPLETED" />
                        <Button type="submit" variant="ghost" size="sm">
                          <Clock className="h-4 w-4 mr-1" />
                          Terminer
                        </Button>
                      </form>
                    )}
                    <form action={handleDelete}>
                      <input type="hidden" name="id" value={appointment.id} />
                      <Button type="submit" variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Supprimer
                      </Button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
