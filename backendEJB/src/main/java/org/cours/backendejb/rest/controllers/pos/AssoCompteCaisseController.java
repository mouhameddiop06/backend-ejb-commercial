package org.cours.backendejb.rest.controllers.pos;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.pos.AssoCompteCaisse;
import org.cours.backendejb.services.interfaces.pos.AssoCompteCaisseService;

@Path("/pos/asso-compte-caisses")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AssoCompteCaisseController {

    @EJB
    private AssoCompteCaisseService assoCompteCaisseService;

    @GET
    public Response findAll() {
        return Response.ok(assoCompteCaisseService.findAll()).build();
    }

    @GET
    @Path("/{idConnexion}/{idCaisse}")
    public Response findById(@PathParam("idConnexion") Long idConnexion, 
                              @PathParam("idCaisse") Long idCaisse) {
        AssoCompteCaisse assoCompteCaisse = assoCompteCaisseService.findById(idConnexion, idCaisse);
        if (assoCompteCaisse == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(assoCompteCaisse).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        return Response.ok()
                .entity(assoCompteCaisseService.findPaginated(page, size))
                .header("X-Total-Count", assoCompteCaisseService.count())
                .build();
    }

    @POST
    public Response create(AssoCompteCaisse assoCompteCaisse) {
        try {
            return Response.status(Response.Status.CREATED).entity(assoCompteCaisseService.create(assoCompteCaisse)).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST).entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    public Response update(AssoCompteCaisse assoCompteCaisse) {
        try {
            return Response.ok(assoCompteCaisseService.update(assoCompteCaisse)).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST).entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @DELETE
    @Path("/{idConnexion}/{idCaisse}")
    public Response delete(@PathParam("idConnexion") Long idConnexion, 
                            @PathParam("idCaisse") Long idCaisse) {
        try {
            assoCompteCaisseService.delete(idConnexion, idCaisse);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST).entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        return Response.ok(assoCompteCaisseService.count()).build();
    }
}
