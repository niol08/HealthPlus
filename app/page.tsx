import PatientForm from '@/components/forms/PatientForm';
import PassKeyModal from '@/components/PassKeyModal';
import Image from 'next/image';
import Link from 'next/link';

export default async function Home({ searchParams }: SearchParamProps) {
  const resolvedParams = await searchParams;
  const isAdmin = resolvedParams.admin === 'true';

  return (
    <div className=' flex h-screen max-h-screen remove-scrollbar'>
      {isAdmin && <PassKeyModal />}
      <section className='remove-scrollbar container my-auto'>
        <div className='sub-container max-w-[496px]'>
          <Image
            src='/assets/icons/logo-full.png'
            alt='Logo'
            width={1000}
            height={1000}
            className='h-10 w-fit mb-5'
          />
          <PatientForm />
          <div className='text-14-regular mt-15 flex justify-between'>
            <p className='justify-items-end text-dark-600 xl:text-left'>
              © 2025 HealthPlus
            </p>
            <Link href='/?admin=true ' className='text-green-500'>
              Admin
            </Link>
          </div>
        </div>
      </section>
      <Image
        src='/assets/images/onboarding-img.png'
        height={1000}
        width={1000}
        alt='patient'
        className='max-w-[50%] side-img'
      />
    </div>
  );
}
