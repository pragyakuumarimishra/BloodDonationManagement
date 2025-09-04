# Online Blood Donation Management System (Java Spring Boot)

## Features
- Donor registration (JWT-authenticated)
- Search donors by blood group, city, availability
- Admin can update/delete any donor
- Donor can update their own record
- Role-based access (DONOR vs ADMIN)
- Secure password hashing (BCrypt)
- Extendable for notifications (SMS/email)

## Tech Stack
- Java 17
- Spring Boot (Web, Data JPA, Security)
- MySQL
- JWT auth
- Maven

## Quick Start
```bash
git clone <repo-url>
cd blood-donation-system
# Configure MySQL credentials in application.properties
mvn spring-boot:run
```

## Endpoints (Sample)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/signup | Register new user (DONOR default) | Public |
| POST | /api/auth/login | Get JWT token | Public |
| POST | /api/donors | Create donor profile | Auth (DONOR/ADMIN) |
| GET | /api/donors?bloodGroup=O+&city=Delhi | Search donors | Auth |
| GET | /api/donors/{id} | Get donor | Auth |
| PUT | /api/donors/{id} | Update donor (admin or owner) | Auth |
| DELETE | /api/donors/{id} | Delete donor (admin) | Auth |
| PATCH | /api/donors/{id}/availability?value=true | Set availability | Auth (admin or owner) |

## Example JSON
Create Donor:
```json
{
  "name": "Ravi Kumar",
  "bloodGroup": "A+",
  "city": "Bangalore",
  "phone": "9876543210",
  "lastDonated": "2025-08-01"
}
```

## Security Notes
- Change `app.jwt.secret` to a Base64 encoded 256-bit key.
- Consider rotating tokens & adding refresh token support.
- Add rate limiting on auth endpoints.

## Future Enhancements
- Email/SMS alert when a required blood group appears
- Donation cooldown logic (e.g., last donation date + 90 days)
- Geolocation & distance sorting
- Multi-language support
- Dashboard analytics (most needed groups, active donors)
- Soft delete & audit trail
- Export donor list (CSV/PDF)
- Add blood bank inventory management

## Testing
Basic unit test included (DonorService). Add integration tests with Testcontainers for MySQL.

## License
Add a license (MIT/Apache-2.0) as needed.
