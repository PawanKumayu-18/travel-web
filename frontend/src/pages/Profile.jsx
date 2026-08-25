import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useGetProfileQuery, useUpdateProfileMutation } from '../features/profile/profileApi';
import { PageLoader } from '../components/common/Loader';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Profile() {
  const { data: profile, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: saving }] = useUpdateProfileMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (profile) reset(profile);
  }, [profile, reset]);

  const onSubmit = async (values) => {
    try {
      await updateProfile(values).unwrap();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err?.data?.message || 'Could not update profile');
    }
  };

  if (isLoading) return <PageLoader />;

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-ocean">My profile</h1>
      <Link to="/profile/bookings" className="mt-1 inline-block text-sm font-medium text-coral hover:underline">
        View my bookings →
      </Link>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 grid gap-5 rounded-ticket bg-white p-6 shadow-ticket sm:grid-cols-2"
      >
        <Input id="name" label="Full name" error={errors.name?.message} {...register('name', { required: true })} />
        <Input id="email" type="email" label="Email" disabled {...register('email')} />
        <Input id="phone" label="Phone" {...register('phone')} />
        <Input id="city" label="City" {...register('city')} />
        <Button type="submit" loading={saving} className="sm:col-span-2">
          Save changes
        </Button>
      </form>
    </section>
  );
}
