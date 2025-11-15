package org.cours.backendejb.rest.controllers.inventory;

import jakarta.ejb.EJB;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.cours.backendejb.entities.inventory.Article;
import org.cours.backendejb.services.interfaces.inventory.ArticleService;
import java.util.List;

@Path("/inventory/articles")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ArticleController {

    @EJB
    private ArticleService articleService;

    @GET
    public Response findAll() {
        List<Article> articles = articleService.findAll();
        return Response.ok(articles).build();
    }

    @GET
    @Path("/{id}")
    public Response findById(@PathParam("id") Long id) {
        Article article = articleService.findById(id);
        if (article == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(article).build();
    }

    @GET
    @Path("/paginated")
    public Response findPaginated(@QueryParam("page") @DefaultValue("0") int page,
                                   @QueryParam("size") @DefaultValue("10") int size) {
        List<Article> articles = articleService.findPaginated(page, size);
        long total = articleService.count();
        return Response.ok()
                .entity(articles)
                .header("X-Total-Count", total)
                .build();
    }

    @GET
    @Path("/lot/{idLot}")
    public Response findByLot(@PathParam("idLot") Long idLot) {
        List<Article> articles = articleService.findByLot(idLot);
        return Response.ok(articles).build();
    }

    @POST
    public Response create(Article article) {
        try {
            Article created = articleService.create(article);
            return Response.status(Response.Status.CREATED).entity(created).build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, Article article) {
        try {
            Article updated = articleService.update(article);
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
            articleService.delete(id);
            return Response.noContent().build();
        } catch (Exception e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"" + e.getMessage() + "\"}").build();
        }
    }

    @GET
    @Path("/count")
    public Response count() {
        long count = articleService.count();
        return Response.ok(count).build();
    }
}
