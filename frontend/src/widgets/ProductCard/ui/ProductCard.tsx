import React from "react";
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";
import { blueGrey } from "@mui/material/colors";

import { LottieIcon } from "../../../shared/ui";
import { LottieIconNames } from "../../../shared/config";

type ProductCardProps = {
  icon: LottieIconNames;
  title: React.ReactNode;
  content: React.ReactNode;
  moreClick: () => void;
  shareClick: () => void;
};

export const ProductCard: React.FC<ProductCardProps> = (props) => {
  const { title, icon, content, shareClick, moreClick } = props;

  return (
    <Card
      sx={{
        flex: 1,
      }}
    >
      <CardActionArea
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <LottieIcon icon={icon} loop autoPlay size={100} />
        <CardContent>
          <Typography gutterBottom variant="h5" color={blueGrey[700]}>
            {title}
          </Typography>
          <Typography
            display="-webkit-box"
            maxWidth={1}
            overflow="hidden"
            textOverflow="ellipsis"
            variant="body2"
            color={blueGrey[600]}
            sx={{
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 8,
            }}
          >
            {content}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" onClick={shareClick}>
          Share
        </Button>
        <Button size="small" onClick={moreClick}>
          Learn More
        </Button>
      </CardActions>
    </Card>
  );
};
