-- Permite borrar mensajes de contacto. Es para limpiar pruebas; se puede quitar después.

drop policy if exists cms_leads_delete on public.cms_leads;
create policy cms_leads_delete on public.cms_leads
for delete to authenticated
using (public.cms_can_write());
