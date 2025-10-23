import { Modal, ModalHeader } from '../../components/ui/Modal'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({ numero: z.string().optional(), razonSocial: z.string().min(1), nit: z.string().min(1), direccion: z.string().min(1), formaPago: z.string().optional() })
type FormData = z.infer<typeof schema>

export function ModalEmitir({ open, onClose, onSubmit, defaults }: { open: boolean; onClose: () => void; onSubmit: (data: FormData) => Promise<void>; defaults?: Partial<FormData> }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: defaults })
  return (
    <Modal open={open} onClose={onClose}>
      <ModalHeader title="Emitir factura" onClose={onClose} />
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="label text-[#5B6672]">Número (opcional)</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('numero')} />
        </div>
        <div>
          <label className="label text-[#5B6672]">Razón Social</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('razonSocial')} />
          {errors.razonSocial && <div className="text-sm text-[#FF0303]">{errors.razonSocial.message}</div>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="label text-[#5B6672]">NIT</label>
            <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('nit')} />
            {errors.nit && <div className="text-sm text-[#FF0303]">{errors.nit.message}</div>}
          </div>
          <div>
            <label className="label text-[#5B6672]">Forma de pago</label>
            <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" placeholder="EFECTIVO/TARJETA/TRANSFERENCIA" {...register('formaPago')} />
          </div>
        </div>
        <div>
          <label className="label text-[#5B6672]">Dirección</label>
          <input className="input bg-[#D9D9D9] text-[#9F9F9F] placeholder:text-[#D9D9D9]" {...register('direccion')} />
          {errors.direccion && <div className="text-sm text-[#FF0303]">{errors.direccion.message}</div>}
        </div>
        <div className="flex gap-2">
          <button className="btn bg-[#ffd322] text-black" disabled={isSubmitting}>Emitir</button>
          <button className="btn bg-[#013f7c] text-white" type="button" onClick={onClose}>Cancelar</button>
        </div>
      </form>
    </Modal>
  )
}

