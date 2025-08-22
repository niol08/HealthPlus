import Image from 'next/image';
import React from 'react';
import RegisterForm from '@/components/forms/RegisterForm';
import { getUser } from '@/lib/actions/patient.action';

const Register = async ({ params }: SearchParamProps) => {
  const { userId } = await Promise.resolve(params);
  const user = await getUser(userId);
  return (
    <div className=' flex h-screen max-h-screen remove-scrollbar'>
      <section className='remove-scrollbar container'>
        <div className='sub-container max-w-[860px] flex-1 flex-col py-10'>
          <Image
            src='/assets/icons/logo-full.png'
            alt='Logo'
            width={1000}
            height={1000}
            className='h-10 w-fit mb-5'
          />
          <RegisterForm user={user} />
          <p className='copyright py-12'>© 2025 HealthPlus</p>
        </div>
      </section>
      <Image
        src='/assets/images/register-img.png'
        height={1000}
        width={1000}
        alt='patient'
        className='max-w-[390px] side-img'
      />
    </div>
  );
};

export default Register;
