import { getUserOnboardingStatus } from '@/actions/user'
import { industries } from '@/data/industries'
import { redirect } from 'next/navigation';
import OnboardingForm from './_components/onboarding-form';

const OnboardingPage = async () => {
  const { isOnboarded } = await getUserOnboardingStatus();

  if (isOnboarded) {
    // Redirect to dashboard if already onboarded
    redirect('/dashboard');
  }
  return ( 
    <main>
      <OnboardingForm industries={industries} />
    </main>
  )
}

export default OnboardingPage