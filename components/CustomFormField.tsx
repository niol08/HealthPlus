import React from 'react';
import Image from 'next/image';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control } from 'react-hook-form';

import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { E164Number } from 'libphonenumber-js/core';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { UserIcon } from './ui/user';
import { CalendarDaysIcon } from './ui/calendar-days';

import { FormFieldType } from './forms/PatientForm';
import { de } from 'zod/locales';
import { AtSignIcon } from './ui/at-sign';
import { VibrateIcon } from './ui/vibrate';
import { Calendar } from 'lucide-react';
import { MapPinHouseIcon } from './ui/map-pin-house';
import { StethoscopeIcon } from './ui/stethoscope';
import { Select, SelectContent, SelectTrigger, SelectValue } from './ui/select';
import { HeartIcon } from './ui/heart';
import { FilePenLineIcon } from './ui/file-pen-line';
import { FrownIcon } from './ui/frown';
import { SyringeIcon } from './ui/syringe';
import { Textarea } from './ui/textarea';
import { UsersIcon } from './ui/users';
import { FileTextIcon } from './ui/file-text';
import { Checkbox } from './ui/checkbox';

interface CustomProps {
  control: Control<any>;
  fieldType: FormFieldType;
  name: string;
  label?: string;
  placeholder?: string;
  iconType?: string;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  renderSkeleton?: (field: any) => React.ReactNode;
}

const renderIcon = (iconType: string | undefined) => {
  if (!iconType) return null;

  switch (iconType) {
    case 'user':
      return (
        <UserIcon size={24} className='ml-2 flex items-center text-dark-600' />
      );
    case 'email':
      return (
        <AtSignIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'phone':
      return (
        <VibrateIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'calendar':
      return (
        <CalendarDaysIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'address':
      return (
        <MapPinHouseIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'stethoscope':
      return (
        <StethoscopeIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'heart':
      return (
        <HeartIcon size={24} className='ml-2 flex items-center text-dark-600' />
      );
    case 'data':
      return (
        <FilePenLineIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'allergy':
      return (
        <FrownIcon size={24} className='ml-2 flex items-center text-dark-600' />
      );
    case 'medication':
      return (
        <SyringeIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    case 'family':
      return (
        <UsersIcon size={24} className='ml-2 flex items-center text-dark-600' />
      );
    case 'history':
      return (
        <FileTextIcon
          size={24}
          className='ml-2 flex items-center text-dark-600'
        />
      );
    default:
      return iconType ? (
        <Image
          src={`/assets/icons/${iconType}.svg`}
          height={24}
          width={24}
          alt={iconType}
          className='ml-2'
        />
      ) : null;
  }
};

const RenderField = ({ field, props }: { field: any; props: CustomProps }) => {
  const {
    fieldType,
    iconType,
    placeholder,
    showTimeSelect,
    dateFormat,
    renderSkeleton,
  } = props;

  switch (fieldType) {
    case FormFieldType.INPUT:
      return (
        <div className='flex rounded-md border border-dark-500 bg-dark-400'>
          {renderIcon(iconType)}

          <FormControl>
            <Input
              placeholder={placeholder}
              {...field}
              className='shad-input border-0'
            />
          </FormControl>
        </div>
      );
    case FormFieldType.PHONE_INPUT:
      return (
        <FormControl>
          <PhoneInput
            defaultCountry='NG'
            placeholder={placeholder}
            international
            withCountryCallingCode
            value={field.value as E164Number | undefined}
            onChange={field.onChange}
            className='input-phone'
          />
        </FormControl>
      );
    case FormFieldType.DATE_PICKER:
      return (
        <div className='flex rounded-md border border-dark-500 bg-dark-400'>
          {renderIcon(iconType)}
          <DatePicker
            selected={field.value}
            onChange={(date) => field.onChange(date)}
            dateFormat={dateFormat ?? 'MM/dd/yyyy'}
            showTimeSelect={showTimeSelect ?? false}
            timeInputLabel='Time:'
            wrapperClassName='date-picker'
          />
        </div>
      );
    case FormFieldType.SKELETON:
      return renderSkeleton ? renderSkeleton(field) : null;
    case FormFieldType.SELECT:
      return (
        <FormControl>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger className='shad-select-trigger w-full'>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent className='shad-select-content'>
              {props.children}
            </SelectContent>
          </Select>
        </FormControl>
      );
    case FormFieldType.TEXTAREA:
      return (
        <FormControl>
          <Textarea
            placeholder={placeholder}
            {...field}
            className='shad-textArea'
            disabled={props.disabled}
          />
        </FormControl>
      );
    case FormFieldType.CHECKBOX:
      return (
        <FormControl>
          <div className='flex items-center gap-4'>
            <Checkbox
              id={props.name}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
            <label htmlFor={props.name} className='checkbox-label'>
              {props.label}
            </label>
          </div>
        </FormControl>
      );
    default:
      return null;
  }
};

const CustomFormField = (props: CustomProps) => {
  const { control, fieldType, name, label } = props;
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className='flex-1'>
          {fieldType !== FormFieldType.CHECKBOX && label && (
            <FormLabel>{label}</FormLabel>
          )}
          <RenderField field={field} props={props} />

          <FormMessage className='shad-error' />
        </FormItem>
      )}
    />
  );
};

export default CustomFormField;
