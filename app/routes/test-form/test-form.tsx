import { useForm } from '@rvf/react-router';
import { z } from 'zod';

export const TestForm = () => {
    const form = useForm({
        schema: z.object({
            firstName: z.string(),
            lastName: z.string().min(1),
            myRadio: z.string(),
            email: z.string().email('Must be a valid email'),
        }),
        defaultValues: {
            firstName: undefined as string | undefined,
            lastName: undefined as string | undefined,
            email: undefined as string | undefined,
            myRadio: undefined as string | undefined,
        },
    });

    return (
        <form {...form.getFormProps()}>
            <h3>Test form</h3>

            <div className="flex flex-col gap-10">
                <label>
                    First name
                    <input {...form.getInputProps('firstName', { type: 'checkbox', value: 'on' })} />
                </label>

                <div className="flex gap-2">
                    <label>
                        Value 1
                        <input
                            {...form.getInputProps('myRadio', {
                                type: 'radio',
                                value: 'value1',
                            })}
                        />
                    </label>
                    <label>
                        Value 2
                        <input
                            {...form.getInputProps('myRadio', {
                                type: 'radio',
                                value: 'value2',
                            })}
                        />
                    </label>
                </div>

                <label>
                    Last name
                    <input {...form.getInputProps('lastName')} />
                </label>

                <label>
                    Email
                    <input {...form.getInputProps('email')} />
                </label>

                <span className="mb-48">Long Text</span>
            </div>

            <button type="submit">Submit</button>
        </form>
    );
};
