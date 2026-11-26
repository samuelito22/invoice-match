import { CalendarIcon } from 'lucide-react';

import { Field, FieldLabel } from '@/shared/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/shared/ui/input-group';

const DateInput = () => (
  <Field className="w-full max-w-sm">
    <FieldLabel htmlFor="date-birth">Date of Birth</FieldLabel>
    <InputGroup className="bg-surface">
      <InputGroupInput id="date-birth" type="date" />
      <InputGroupAddon>
        <CalendarIcon aria-hidden="true" />
      </InputGroupAddon>
    </InputGroup>
  </Field>
);

export default DateInput;
