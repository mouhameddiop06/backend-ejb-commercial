package org.cours.backendejb.rest.controllers.inventory;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.inventory.Variete;
import org.cours.backendejb.services.interfaces.inventory.VarieteService;
import java.util.List;

@Path("/inventory/varietes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class VarieteController {

    @EJB
    private VarieteService varieteService;

    @GET
    public Response findAll() {
        List<Variete> varietes = varieteService.findAll();
        return Response.ok(varietes).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Variete variete = varieteService.findById(id);
        if (variete == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(variete).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Variete> varietes = varieteService.findPaginated(page, size);
        long total = varieteService.count();
        return Response.ok()
                .entity(varietes)
                .header("X-Total-Count", total)
                .build();
    }

    @GET
    @Path("/produit/{idProduit}")
    public Response findByProduit(@PathParam("idProduit") Long idProduit) {
        List<Variete> varietes = varieteService.findByProduit(idProduit);
        return Response.ok(varietes).build();
    }

    @GET
    @Path("/type/{idTypeVariete}")
    public Response findByTypeVariete(@PathParam("idTypeVariete") Long idTypeVariete) {
        List<Variete> varietes = varieteService.findByTypeVariete(idTypeVariete);
        return Response.ok(varietes).build();
    }

    @POST
    public Response create(Variete variete) {
        try {
            Variete created = varieteService.create(variete);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Variete variete) {
        try {
            Variete updated = varieteService.update(variete);
            return Response.ok(updated).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @DELETE
    @Path("/{id}")
    public Response delete(@PathParam("id") Long id) {
        try {
            varieteService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        long count = varieteService.count();
        return Response.ok(count).build();
    }
}
