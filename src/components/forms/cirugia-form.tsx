"use client";
import {
  Button,
  DatePicker,
  DateField,
  Calendar,
  FieldError,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
  toast,
  ListBox,
  Description,
  ComboBox,
  TextArea,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { cirugiaSchema } from "./schemas/cirugia-schema";
import { addCirugia, updateCirugia } from "@/app/(dashboard)/cirugias/actions";
import { Cirugia } from "@/app/(dashboard)/cirugias/types";

export function CirugiaForm({
  setOpen,
  cirugia,
  pacientes,
  isPendingPacientes,
}: {
  setOpen: (open: boolean) => void;
  cirugia: Cirugia | null;
  pacientes: { id: string; nombre: string; ubicacion: string | null }[];
  isPendingPacientes: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const form = useForm<z.input<typeof cirugiaSchema>>({
    defaultValues: {
      pacienteId: cirugia ? cirugia.paciente.id : "",
      fechaCirugia: cirugia ? cirugia.fechaCirugia : "",
      turno: cirugia?.turno ?? undefined,
      notas: cirugia?.notas ?? undefined,
    },
    resolver: zodResolver(cirugiaSchema),
  });

  console.log(cirugia);

  const onSubmit = async (dataForm: z.output<typeof cirugiaSchema>) => {
    setLoading(true);

    const promise = cirugia
      ? updateCirugia(dataForm, cirugia.id).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data;
        })
      : addCirugia(dataForm).then((res) => {
          if (res && res.error) throw new Error(res.error);
          return res?.data;
        });

    try {
      await toast.promise(promise, {
        loading: cirugia ? "Actualizando cirugía..." : "Agregando cirugía...",
        success: (message) => message,
        error: (err) => (err as Error)?.message,
      });

      setOpen(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <Controller
        name="pacienteId"
        control={form.control}
        render={({ field, formState }) => (
          <ComboBox
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            defaultFilter={(text, inputValue) => {
              const normalize = (s: string) =>
                s
                  .normalize("NFD")
                  .replace(/[\u0300-\u036f]/g, "") // quitar acentos
                  .toLowerCase();
              return normalize(text).includes(normalize(inputValue));
            }}
            isInvalid={!!formState.errors.pacienteId}
          >
            <Label isRequired>Paciente</Label>
            <ComboBox.InputGroup>
              <Input placeholder="Buscar paciente..." variant="secondary" />
              <ComboBox.Trigger />
            </ComboBox.InputGroup>
            <ComboBox.Popover>
              <ListBox>
                {pacientes.map((p) => (
                  <ListBox.Item
                    key={p.id}
                    id={p.id}
                    textValue={`${p.nombre} ${p.ubicacion}`}
                  >
                    <div className="flex flex-col">
                      <Label>{p.nombre}</Label>
                      <Description>{p.ubicacion}</Description>
                    </div>
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
                {isPendingPacientes && (
                  <ListBox.Item className="py-4 justify-center">
                    <Spinner />
                    <span>Cargando...</span>
                  </ListBox.Item>
                )}
              </ListBox>
            </ComboBox.Popover>
            {formState.errors.pacienteId && (
              <FieldError>{formState.errors.pacienteId.message}</FieldError>
            )}
          </ComboBox>
        )}
      />

      <Controller
        name="fechaCirugia"
        control={form.control}
        render={({ field, formState }) => (
          <DatePicker
            className="w-full"
            name="fechaCirugia"
            value={field.value ? parseDate(field.value) : null}
            onChange={(dateValue: CalendarDate | null) =>
              field.onChange(dateValue ? dateValue.toString() : undefined)
            }
            onBlur={field.onBlur}
            isDisabled={loading}
            isInvalid={!!formState.errors.fechaCirugia}
          >
            <Label isRequired>Fecha de cirugía</Label>
            <DateField.Group fullWidth variant="secondary">
              <DateField.Input>
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>
              <DateField.Suffix>
                <DatePicker.Trigger>
                  <DatePicker.TriggerIndicator />
                </DatePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>
            <DatePicker.Popover>
              <Calendar aria-label="Event date">
                <Calendar.Header>
                  <Calendar.YearPickerTrigger>
                    <Calendar.YearPickerTriggerHeading />
                    <Calendar.YearPickerTriggerIndicator />
                  </Calendar.YearPickerTrigger>
                  <Calendar.NavButton slot="previous" />
                  <Calendar.NavButton slot="next" />
                </Calendar.Header>
                <Calendar.Grid>
                  <Calendar.GridHeader>
                    {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                  </Calendar.GridHeader>
                  <Calendar.GridBody>
                    {(date) => <Calendar.Cell date={date} />}
                  </Calendar.GridBody>
                </Calendar.Grid>
                <Calendar.YearPickerGrid>
                  <Calendar.YearPickerGridBody>
                    {({ year }) => <Calendar.YearPickerCell year={year} />}
                  </Calendar.YearPickerGridBody>
                </Calendar.YearPickerGrid>
              </Calendar>
            </DatePicker.Popover>
            {formState.errors.fechaCirugia && (
              <FieldError>{formState.errors.fechaCirugia.message}</FieldError>
            )}
          </DatePicker>
        )}
      />

      <Controller
        name="turno"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.turno}>
            <Label htmlFor="turno">Turno</Label>
            <Input
              id="turno"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
              type="number"
            />
            {formState.errors.turno && (
              <FieldError>{formState.errors.turno.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Controller
        name="notas"
        control={form.control}
        render={({ field, formState }) => (
          <TextField fullWidth isInvalid={!!formState.errors.notas}>
            <Label htmlFor="notas">Notas</Label>
            <TextArea
              id="notas"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={loading}
              variant="secondary"
            />
            {formState.errors.notas && (
              <FieldError>{formState.errors.notas.message}</FieldError>
            )}
          </TextField>
        )}
      />

      <Button isPending={loading} isDisabled={loading} fullWidth type="submit">
        {({ isPending }) => (
          <>
            {isPending && <Spinner color="current" size="sm" />}
            <span>
              {cirugia
                ? isPending
                  ? "Editando..."
                  : "Editar"
                : isPending
                  ? "Agregando..."
                  : "Agregar"}
            </span>
          </>
        )}
      </Button>
    </Form>
  );
}
