describe("Reqees.in API Testing", () => {
  const baseUrl = "https://reqres.in/api";
  const apiKey = "reqres-free-v1";
  const defaultHeaders = {
    "x-api-key": apiKey,
    "Content-Type": "application/json",
  };

  // 1. List Users
  describe("List Users", () => {
    it("should get list of users with pagination", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/users?page=2`,
        headers: defaultHeaders,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("page", 2);
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.be.an("array");
        expect(response.body.data.length).to.be.greaterThan(0);
        expect(response.body).to.have.property("total");
        expect(response.body).to.have.property("total_pages");
      });
    });
  });

  // 2. Single User
  describe("Single User", () => {
    it("should get single user by ID", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/users/2`,
        headers: defaultHeaders,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.have.property("id", 2);
        expect(response.body.data).to.have.property("email");
        expect(response.body.data).to.have.property("first_name");
        expect(response.body.data).to.have.property("last_name");
        expect(response.body.data).to.have.property("avatar");
      });
    });
  });

  // 3. Single User Not Found
  describe("Single User Not Found", () => {
    it("should return 404 for non-existent user", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/users/23`,
        headers: defaultHeaders,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.deep.equal({});
      });
    });
  });

  // 4. List Resources
  describe("List Resources", () => {
    it("should get list of resources", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/unknown`,
        headers: defaultHeaders,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("page");
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.be.an("array");
        expect(response.body.data.length).to.be.greaterThan(0);
        response.body.data.forEach((resource) => {
          expect(resource).to.have.property("id");
          expect(resource).to.have.property("name");
          expect(resource).to.have.property("year");
          expect(resource).to.have.property("color");
          expect(resource).to.have.property("pantone_value");
        });
      });
    });
  });

  // 5. Single Resource
  describe("Single Resource", () => {
    it("should get single resource by ID", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/unknown/2`,
        headers: defaultHeaders,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.have.property("id", 2);
        expect(response.body.data).to.have.property("name");
        expect(response.body.data).to.have.property("year");
        expect(response.body.data).to.have.property("color");
        expect(response.body.data).to.have.property("pantone_value");
      });
    });
  });

  // 6. Single Resource Not Found
  describe("Single Resource Not Found", () => {
    it("should return 404 for non-existent resource", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/unknown/23`,
        headers: defaultHeaders,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.deep.equal({});
      });
    });
  });

  // 7. Create User (POST)
  describe("Create User", () => {
    it("should create new user successfully", () => {
      const userData = {
        name: "morpheus",
        job: "leader",
      };

      cy.request({
        method: "POST",
        url: `${baseUrl}/users`,
        headers: defaultHeaders,
        body: userData,
      }).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property("name", userData.name);
        expect(response.body).to.have.property("job", userData.job);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("createdAt");

        // Verify createdAt is a valid date
        const createdAt = new Date(response.body.createdAt);
        expect(createdAt).to.be.instanceOf(Date);
        expect(createdAt.getTime()).to.not.be.NaN;
      });
    });
  });

  // 8. Update User (PUT)
  describe("Update User (PUT)", () => {
    it("should update user completely", () => {
      const userData = {
        name: "morpheus",
        job: "zion resident",
      };

      cy.request({
        method: "PUT",
        url: `${baseUrl}/users/2`,
        headers: defaultHeaders,
        body: userData,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", userData.name);
        expect(response.body).to.have.property("job", userData.job);
        expect(response.body).to.have.property("updatedAt");

        const updatedAt = new Date(response.body.updatedAt);
        expect(updatedAt).to.be.instanceOf(Date);
        expect(updatedAt.getTime()).to.not.be.NaN;
      });
    });
  });

  // 9. Update User (PATCH)
  describe("Update User (PATCH)", () => {
    it("should update user partially", () => {
      const userData = {
        name: "morpheus",
        job: "zion resident",
      };

      cy.request({
        method: "PATCH",
        url: `${baseUrl}/users/2`,
        headers: defaultHeaders,
        body: userData,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", userData.name);
        expect(response.body).to.have.property("job", userData.job);
        expect(response.body).to.have.property("updatedAt");

        // Verify updatedAt is a valid date
        const updatedAt = new Date(response.body.updatedAt);
        expect(updatedAt).to.be.instanceOf(Date);
        expect(updatedAt.getTime()).to.not.be.NaN;
      });
    });
  });

  // 10. Delete User
  describe("Delete User", () => {
    it("should delete user successfully", () => {
      cy.request({
        method: "DELETE",
        url: `${baseUrl}/users/2`,
        headers: defaultHeaders,
      }).then((response) => {
        expect(response.status).to.eq(204);
        expect(response.body).to.be.empty;
      });
    });
  });

  // 11. Register Successful
  describe("Register Successful", () => {
    it("should register user successfully", () => {
      const registerData = {
        email: "eve.holt@reqres.in",
        password: "pistol",
      };

      cy.request({
        method: "POST",
        url: `${baseUrl}/register`,
        headers: defaultHeaders,
        body: registerData,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("token");
        expect(response.body.id).to.be.a("number");
        expect(response.body.token).to.be.a("string");
        expect(response.body.token.length).to.be.greaterThan(0);
      });
    });
  });

  // 12. Register Unsuccessful
  describe("Register Unsuccessful", () => {
    it("should fail to register without password", () => {
      const registerData = {
        email: "sydney@fife",
      };

      cy.request({
        method: "POST",
        url: `${baseUrl}/register`,
        headers: defaultHeaders,
        body: registerData,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property("error", "Missing password");
      });
    });
  });

  // 13. Login Successful
  describe("Login Successful", () => {
    it("should login successfully", () => {
      const loginData = {
        email: "eve.holt@reqres.in",
        password: "cityslicka",
      };

      cy.request({
        method: "POST",
        url: `${baseUrl}/login`,
        headers: defaultHeaders,
        body: loginData,
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("token");
        expect(response.body.token).to.be.a("string");
        expect(response.body.token.length).to.be.greaterThan(0);
      });
    });
  });

  // 14. Login Unsuccessful
  describe("Login Unsuccessful", () => {
    it("should fail to login without password", () => {
      const loginData = {
        email: "peter@klaven",
      };

      cy.request({
        method: "POST",
        url: `${baseUrl}/login`,
        headers: defaultHeaders,
        body: loginData,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property("error", "Missing password");
      });
    });
  });

  // 15. Delayed Response
  describe("Delayed Response", () => {
    it("should handle delayed response within timeout", () => {
      const startTime = new Date().getTime();

      cy.request({
        method: "GET",
        url: `${baseUrl}/users?delay=3`,
        headers: defaultHeaders,
        timeout: 10000,
      }).then((response) => {
        const endTime = new Date().getTime();
        const responseTime = endTime - startTime;

        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("data");
        expect(response.body.data).to.be.an("array");

        // Verify the delay was approximately 3 seconds
        expect(responseTime).to.be.greaterThan(2500);
        expect(responseTime).to.be.lessThan(5000);
      });
    });
  });
});
