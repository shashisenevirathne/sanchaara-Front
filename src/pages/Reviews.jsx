import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { useTranslation } from "react-i18next";
import "./Reviews.css";

function Reviews() {
  const { t } = useTranslation();
  const [places, setPlaces] = useState([]);
  const [filteredPlaces, setFilteredPlaces] = useState([]);
  const [expandedPlaces, setExpandedPlaces] = useState(new Set());
  const [reviews, setReviews] = useState({});
  const [newReview, setNewReview] = useState({});
  const [newRating, setNewRating] = useState({});
  const [hoverRating, setHoverRating] = useState({});
  const [searchName, setSearchName] = useState("");
  const [loginPrompt, setLoginPrompt] = useState({ open: false, placeId: null });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    axios
      .get("/api/places")
      .then((res) => {
        setPlaces(res.data);
        setFilteredPlaces(res.data);
      })
      .catch(console.error);
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchName(value);
    if (!value.trim()) setFilteredPlaces(places);
    else {
      const filtered = places.filter((p) =>
        (p.translated_name || p.name).toLowerCase().includes(value.toLowerCase())
      );
      setFilteredPlaces(filtered);
    }
  };

  const togglePlace = async (placeId) => {
    const updated = new Set(expandedPlaces);
    if (expandedPlaces.has(placeId)) {
      updated.delete(placeId);
      setExpandedPlaces(updated);
      return;
    }
    updated.add(placeId);
    setExpandedPlaces(updated);

    if (!reviews[placeId]) {
      try {
        const res = await axios.get(`/api/reviews/place/${placeId}`);
        setReviews((prev) => ({ ...prev, [placeId]: res.data }));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSubmitReview = (placeId) => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      setLoginPrompt({ open: true, placeId });
      return;
    }

    const comment = newReview[placeId]?.trim();
    const rating = newRating[placeId] || 5;
    if (!comment) return;

    axios
      .post(
        "/api/reviews",
        { place_id: placeId, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const reviewWithUser = res.data;
        setReviews((prev) => ({
          ...prev,
          [placeId]: [...(prev[placeId] || []), reviewWithUser],
        }));
        setNewReview((prev) => ({ ...prev, [placeId]: "" }));
        setNewRating((prev) => ({ ...prev, [placeId]: 5 }));
        setHoverRating((prev) => ({ ...prev, [placeId]: 0 }));
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("authToken");
          setIsLoggedIn(false);
          setLoginPrompt({ open: true, placeId });
        } else {
          console.error(err);
        }
      });
  };

  const handleLoginPromptChoice = (choice) => {
    setLoginPrompt({ open: false, placeId: null });
    if (choice === "yes") navigate("/login");
  };

  return (
    <Box className="reviews-container">
      <Typography variant="h4" className="reviews-title" gutterBottom>
        {t('PlacesReviews')}
      </Typography>

      <TextField
        label={t('searchPlace')}
        value={searchName}
        onChange={handleSearch}
        fullWidth
        margin="normal"
      />

      <Box className="places-grid">
        {filteredPlaces.map((place) => (
          <Card className="reviews-card" key={place.id}>
            <Box
              className="card-image-container"
              onClick={() => togglePlace(place.id)}
            >
              <img src={place.image_url || ""} alt={place.translated_name || place.name} />
              <Box className="card-overlay">
                <Typography variant="h6">{place.translated_name || place.name}</Typography>
                {place.average_rating && (
                  <Box className="avg-stars">
                    {Array.from({ length: 5 }, (_, i) =>
                      i < Math.round(place.average_rating) ? (
                        <StarIcon key={i} fontSize="small" />
                      ) : (
                        <StarBorderIcon key={i} fontSize="small" />
                      )
                    )}
                    <Typography variant="body2" style={{ marginLeft: "6px", color: "#fff" }}>
                      {place.average_rating.toFixed(1)}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>

            {expandedPlaces.has(place.id) && (
              <Box className="review-section">
                {reviews[place.id]?.length > 0 ? (
                  reviews[place.id].map((r) => (
                    <Box key={r.id} className="review-item">
                      <span className="username">{r.username}</span>
                      <span className="stars">
                        {Array.from({ length: 5 }, (_, i) =>
                          i < r.rating ? <StarIcon key={i} fontSize="small" /> : <StarBorderIcon key={i} fontSize="small" />
                        )}
                      </span>
                      <span className="comment">{r.comment}</span>
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    {t('noReviews')}
                  </Typography>
                )}

                {isLoggedIn ? (
                  <Box className="review-form">
                    <Box className="star-rating">
                      {Array.from({ length: 5 }, (_, i) => {
                        const starValue = i + 1;
                        return (
                          <span
                            key={i}
                            onClick={() => setNewRating((prev) => ({ ...prev, [place.id]: starValue }))}
                            onMouseEnter={() => setHoverRating((prev) => ({ ...prev, [place.id]: starValue }))}
                            onMouseLeave={() => setHoverRating((prev) => ({ ...prev, [place.id]: 0 }))}
                            style={{ cursor: "pointer", marginRight: "4px" }}
                          >
                            {starValue <= (hoverRating[place.id] || newRating[place.id] || 5) ? (
                              <StarIcon style={{ color: "#FFD700" }} />
                            ) : (
                              <StarBorderIcon style={{ color: "#FFD700" }} />
                            )}
                          </span>
                        );
                      })}
                    </Box>

                    <TextField
                      label={t('comment')}
                      value={newReview[place.id] || ""}
                      onChange={(e) =>
                        setNewReview((prev) => ({ ...prev, [place.id]: e.target.value }))
                      }
                      fullWidth
                      multiline
                      minRows={2}
                      maxRows={6}
                      inputProps={{ maxLength: 200 }}
                      helperText={`${(newReview[place.id] || "").length}/200`}
                    />

                    <Button variant="contained" onClick={() => handleSubmitReview(place.id)}>
                      {t('submit')}
                    </Button>
                  </Box>
                ) : (
                  <Typography variant="body2" color="error" mt={1}>
                    {t('mustLoginReview')}
                  </Typography>
                )}
              </Box>
            )}
          </Card>
        ))}
      </Box>

      <Dialog open={loginPrompt.open} onClose={() => setLoginPrompt({ open: false })}>
        <DialogTitle>{t('loginPrompt')}</DialogTitle>
        <DialogActions>
          <Button onClick={() => handleLoginPromptChoice("yes")} color="primary">
            {t('yes')}
          </Button>
          <Button onClick={() => handleLoginPromptChoice("no")} color="secondary">
            {t('no')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Reviews;
