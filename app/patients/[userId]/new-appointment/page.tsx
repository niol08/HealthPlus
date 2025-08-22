import AppointmentForm from '@/components/forms/AppointmentForm';
import PatientForm from '@/components/forms/PatientForm';
import { getPatient } from '@/lib/actions/patient.action';
import Image from 'next/image';
import Link from 'next/link';

export default async function NewAppointment({ params }: SearchParamProps) {
  const { userId } = await Promise.resolve(params);
  const patient = await getPatient(userId);
  return (
    <div className=' flex h-screen max-h-screen'>
      <section className='remove-scrollbar container my-3'>
        <div className='sub-container max-w-[860px] flex-1 justify-between'>
          <Image
            src='/assets/icons/logo-full.png'
            alt='Logo'
            width={1000}
            height={1000}
            className='h-10 w-fit mb-5'
          />
          <AppointmentForm
            type='create'
            userId={userId}
            patientId={patient.$id}
          />

          <p className='copyright mt-10 py-12'>© 2025 HealthPlus</p>
        </div>
      </section>
      <Image
        src='/assets/images/appointment-img.png'
        height={1000}
        width={1000}
        alt='appointment'
        className='max-w-[390px] side-img bg-bottom'
      />
    </div>
  );
}
