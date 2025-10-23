import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Modal, ModalHeader } from './Modal'
import { useClientes } from '../../hooks/useClientes'
import { useToast } from './Toast'

const schema = z.object({
  nombre: z.string().min(1, 'Nombre es requerido'),
  nit: z.string().optional(),
  telefono: z.string().optional(),
  direccion: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function QuickCreateClienteModal({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (cliente: any) => void }) {
  const { create } = useClientes()
  const toast = useToast()
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      const nuevo = await create.mutateAsync({
        nombre: data.nombre,
        nit: data.nit || 'CF',
        telefono: data.telefono,
        direccion: data.direccion,
      })
      toast.success('Cliente creado')
      reset()
      onCreated(nuevo)
      onClose()
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Error creando cliente')
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <ModalHeader title="Crear cliente" onClose={onClose} />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="label text-[#5B6672]">Nombre</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('nombre')} />
          {errors.nombre && <p className="text-sm text-[#FF0303]">{errors.nombre.message}</p>}
        </div>
        <div>
          <label className="label text-[#5B6672]">NIT</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" placeholder="CF" {...register('nit')} />
        </div>
        <div>
          <label className="label text-[#5B6672]">Teléfono</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('telefono')} />
        </div>
        <div>
          <label className="label text-[#5B6672]">Dirección</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('direccion')} />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn bg-[#013f7c] text-white" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn bg-[#ffd322] text-black" disabled={isSubmitting}>Crear</button>
        </div>
      </form>
    </Modal>
  )
}

